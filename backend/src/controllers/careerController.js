const mongoose = require('mongoose');
const Career = require('../models/Career');
const Skill = require('../models/Skill');
const Pathway = require('../models/Pathway');
const Opportunity = require('../models/Opportunity');
const Resource = require('../models/Resource');
const Assessment = require('../models/Assessment');
const User = require('../models/User');
const { scoreAssessment } = require('../utils/assessmentScoring');

/**
 * Helper to keep Skill.career_ids synced with Career.skills (many-to-many).
 */
async function syncCareerSkills(careerId, skillIds) {
  const validIds = (skillIds || []).map((id) => new mongoose.Types.ObjectId(id));

  // Remove this career from any skills no longer linked
  await Skill.updateMany(
    { career_ids: careerId, _id: { $nin: validIds } },
    { $pull: { career_ids: careerId } }
  );

  // Add this career to linked skills
  if (validIds.length > 0) {
    await Skill.updateMany(
      { _id: { $in: validIds } },
      { $addToSet: { career_ids: careerId } }
    );
  }
}

/**
 * GET /api/careers
 * Public endpoint (optionally personalized if Bearer token is present).
 * Supports filters: q, industry, interest, education_stage, sort
 */
async function getCareers(req, res, next) {
  try {
    const { q, industry, interest, education_stage, sort } = req.query;
    const filter = {};

    if (industry && industry !== 'all') {
      filter.industry = industry;
    }

    if (interest && interest !== 'all') {
      filter.interest_tags = interest;
    }

    if (q && q.trim()) {
      const regex = new RegExp(q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [
        { title: regex },
        { description: regex },
        { industry: regex },
        { interest_tags: regex }
      ];
    }

    if (education_stage && ['Class 10', 'Class 12', 'UG'].includes(education_stage)) {
      const matchingPathways = await Pathway.find({ education_stage }).select('career_ids').lean();
      const stageCareerIds = matchingPathways.flatMap((p) => p.career_ids);
      filter._id = { $in: stageCareerIds };
    }

    const careers = await Career.find(filter)
      .populate('skills', 'name category level')
      .lean();

    // Attach education stages available per career from Pathways for card badges
    const careerIds = careers.map((c) => c._id);
    const pathways = await Pathway.find({ career_ids: { $in: careerIds } })
      .select('career_ids education_stage')
      .lean();

    const stageMap = new Map();
    for (const p of pathways) {
      for (const cid of p.career_ids) {
        const key = cid.toString();
        if (!stageMap.has(key)) stageMap.set(key, new Set());
        stageMap.get(key).add(p.education_stage);
      }
    }

    // Check if logged-in student has a saved assessment to pre-rank cards
    let latestAssessment = null;
    let matchByCareerId = new Map();
    let rankByCareerId = new Map();

    if (req.user) {
      latestAssessment = await Assessment.findOne({ user_id: req.user._id })
        .sort({ createdAt: -1 })
        .lean();

      if (latestAssessment) {
        // Compute scores across all fetched careers from saved responses so every card ranks smoothly
        const allAnswers = (latestAssessment.responses || []).map((r) => ({
          question_id: r.question_id,
          selected_option: r.selected_option
        }));
        const { rankedAll } = scoreAssessment(allAnswers, careers);
        rankedAll.forEach((item) => {
          matchByCareerId.set(item.career_id.toString(), item.match_percentage);
        });

        // Preserve exact top-5 ranks from saved assessment
        (latestAssessment.ranked_careers || []).forEach((item, index) => {
          const idStr = item.career_id.toString();
          matchByCareerId.set(idStr, item.match_percentage);
          rankByCareerId.set(idStr, index + 1);
        });
      }
    }

    let enriched = careers.map((c) => {
      const idStr = c._id.toString();
      const stages = Array.from(stageMap.get(idStr) || []);
      return {
        ...c,
        education_stages: stages,
        match_percentage: matchByCareerId.has(idStr) ? matchByCareerId.get(idStr) : null,
        assessment_rank: rankByCareerId.has(idStr) ? rankByCareerId.get(idStr) : null
      };
    });

    // Sort logic: default to pre-ranked if student took assessment, else views_count / title
    if (sort === 'title') {
      enriched.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === 'popular') {
      enriched.sort((a, b) => (b.views_count || 0) - (a.views_count || 0));
    } else if (latestAssessment && sort !== 'popular') {
      enriched.sort((a, b) => {
        const rankA = a.assessment_rank || 999;
        const rankB = b.assessment_rank || 999;
        if (rankA !== rankB) return rankA - rankB;
        return (b.match_percentage || 0) - (a.match_percentage || 0);
      });
    } else {
      enriched.sort((a, b) => (b.views_count || 0) - (a.views_count || 0));
    }

    // Distinct filter metadata
    const allCareers = await Career.find({}).select('industry interest_tags').lean();
    const industries = Array.from(new Set(allCareers.map((c) => c.industry))).sort();
    const interests = Array.from(new Set(allCareers.flatMap((c) => c.interest_tags || []))).sort();

    res.json({
      careers: enriched,
      has_assessment: Boolean(latestAssessment),
      filters: {
        industries,
        interests,
        education_stages: ['Class 10', 'Class 12', 'UG']
      }
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/careers/industries
 * Summary industry cards with counts for the Home page.
 */
async function getIndustrySummary(_req, res, next) {
  try {
    const summary = await Career.aggregate([
      {
        $group: {
          _id: '$industry',
          count: { $sum: 1 },
          sampleCareers: { $push: '$title' }
        }
      },
      { $sort: { count: -1, _id: 1 } }
    ]);

    res.json({
      industries: summary.map((item) => ({
        name: item._id,
        count: item.count,
        sample_careers: item.sampleCareers.slice(0, 3)
      }))
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/careers/:id
 * Returns full career detail, linked skills, pathways, and approved opportunities.
 * Increments views_count unless ?skip_view=1 is passed.
 */
async function getCareerById(req, res, next) {
  try {
    const { id } = req.params;
    const skipView = req.query.skip_view === '1';

    const updateOp = skipView ? {} : { $inc: { views_count: 1 } };
    const career = await Career.findByIdAndUpdate(id, updateOp, { new: true })
      .populate('skills', 'name category level description')
      .lean();

    if (!career) {
      return res.status(404).json({ message: 'Career not found.' });
    }

    const careerSkillIds = (career.skills || []).map((s) => s._id);

    const [pathways, opportunities, resources] = await Promise.all([
      Pathway.find({ career_ids: career._id }).sort({ education_stage: 1, name: 1 }).lean(),
      Opportunity.find({ career_id: career._id, status: 'approved' }).sort({ createdAt: -1 }).lean(),
      Resource.find({
        $or: [{ career_ids: career._id }, { skill_ids: { $in: careerSkillIds } }]
      })
        .populate('skill_ids', 'name level')
        .sort({ type: 1, title: 1 })
        .lean()
    ]);

    let matchPercentage = null;
    if (req.user) {
      const latestAssessment = await Assessment.findOne({ user_id: req.user._id })
        .sort({ createdAt: -1 })
        .lean();
      if (latestAssessment) {
        const savedMatch = (latestAssessment.ranked_careers || []).find(
          (rc) => rc.career_id.toString() === career._id.toString()
        );
        if (savedMatch) {
          matchPercentage = savedMatch.match_percentage;
        } else {
          const allAnswers = (latestAssessment.responses || []).map((r) => ({
            question_id: r.question_id,
            selected_option: r.selected_option
          }));
          const allCareers = await Career.find({}).select('interest_tags').lean();
          const { rankedAll } = scoreAssessment(allAnswers, allCareers);
          const found = rankedAll.find((r) => r.career_id.toString() === career._id.toString());
          if (found) matchPercentage = found.match_percentage;
        }
      }
    }

    res.json({
      career: {
        ...career,
        match_percentage: matchPercentage
      },
      pathways,
      opportunities,
      resources
    });
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/careers (Admin)
 */
async function createCareer(req, res, next) {
  try {
    const {
      title,
      description,
      industry,
      daily_responsibilities,
      work_environment,
      salary_range,
      growth_outlook,
      interest_tags,
      skills
    } = req.body;

    const career = await Career.create({
      title,
      description,
      industry,
      daily_responsibilities: Array.isArray(daily_responsibilities) ? daily_responsibilities : [],
      work_environment,
      salary_range,
      growth_outlook,
      interest_tags: Array.isArray(interest_tags) ? interest_tags : [],
      skills: Array.isArray(skills) ? skills : []
    });

    await syncCareerSkills(career._id, career.skills);
    const populated = await Career.findById(career._id).populate('skills', 'name category level');
    res.status(201).json({ career: populated });
  } catch (err) {
    next(err);
  }
}

/**
 * PUT /api/careers/:id (Admin)
 */
async function updateCareer(req, res, next) {
  try {
    const { id } = req.params;
    const payload = { ...req.body };
    delete payload.views_count;

    const career = await Career.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true
    });
    if (!career) {
      return res.status(404).json({ message: 'Career not found.' });
    }

    if (Array.isArray(req.body.skills)) {
      await syncCareerSkills(career._id, career.skills);
    }

    const populated = await Career.findById(career._id).populate('skills', 'name category level');
    res.json({ career: populated });
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /api/careers/:id (Admin)
 */
async function deleteCareer(req, res, next) {
  try {
    const { id } = req.params;
    const career = await Career.findByIdAndDelete(id);
    if (!career) {
      return res.status(404).json({ message: 'Career not found.' });
    }

    // Clean up references cleanly across collections
    await Promise.all([
      Skill.updateMany({ career_ids: career._id }, { $pull: { career_ids: career._id } }),
      Pathway.updateMany({ career_ids: career._id }, { $pull: { career_ids: career._id } }),
      Opportunity.deleteMany({ career_id: career._id }),
      Resource.updateMany({ career_ids: career._id }, { $pull: { career_ids: career._id } }),
      User.updateMany({ saved_careers: career._id }, { $pull: { saved_careers: career._id } }),
      Assessment.updateMany({}, { $pull: { ranked_careers: { career_id: career._id } } })
    ]);

    res.json({ message: 'Career deleted successfully.' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getCareers,
  getIndustrySummary,
  getCareerById,
  createCareer,
  updateCareer,
  deleteCareer
};
