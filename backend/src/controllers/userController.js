const User = require('../models/User');
const Career = require('../models/Career');
const Pathway = require('../models/Pathway');
const Resource = require('../models/Resource');
const Assessment = require('../models/Assessment');

/**
 * GET /api/users/me/dashboard (Protected)
 * Aggregates saved careers, latest assessment, skill-gap progress, and recommended pathways.
 */
async function getDashboard(req, res, next) {
  try {
    const user = await User.findById(req.user._id)
      .select('-password')
      .populate({
        path: 'saved_careers',
        populate: { path: 'skills', select: 'name category level description' }
      })
      .populate('my_skills', 'name category level description')
      .lean();

    const latestAssessment = await Assessment.findOne({ user_id: req.user._id })
      .sort({ createdAt: -1 })
      .populate({
        path: 'ranked_careers.career_id',
        populate: { path: 'skills', select: 'name category level' }
      })
      .lean();

    const mySkillIds = new Set((user.my_skills || []).map((s) => s._id.toString()));

    const savedCareersWithGap = (user.saved_careers || []).map((career) => {
      const required = career.skills || [];
      const matched = required.filter((s) => mySkillIds.has(s._id.toString()));
      const missing = required.filter((s) => !mySkillIds.has(s._id.toString()));
      const readinessPercentage =
        required.length > 0 ? Math.round((matched.length / required.length) * 100) : 100;

      return {
        ...career,
        skill_progress: {
          total_skills: required.length,
          completed_skills: matched.length,
          readiness_percentage: readinessPercentage,
          skill_gap_percentage: 100 - readinessPercentage,
          missing_skills: missing
        }
      };
    });

    // Recommended pathways based on saved careers + top assessed careers + user's education_stage
    const targetCareerIds = new Set(
      (user.saved_careers || []).map((c) => c._id.toString())
    );
    if (latestAssessment?.ranked_careers) {
      latestAssessment.ranked_careers.slice(0, 3).forEach((rc) => {
        if (rc.career_id?._id) targetCareerIds.add(rc.career_id._id.toString());
      });
    }

    const targetIdsArray = Array.from(targetCareerIds);
    let recommendedPathways = [];
    if (targetIdsArray.length > 0) {
      recommendedPathways = await Pathway.find({
        career_ids: { $in: targetIdsArray }
      })
        .populate('career_ids', 'title')
        .lean();

      // Prioritize pathways matching student's current education_stage
      recommendedPathways.sort((a, b) => {
        const aMatches = a.education_stage === user.education_stage ? 0 : 1;
        const bMatches = b.education_stage === user.education_stage ? 0 : 1;
        if (aMatches !== bMatches) return aMatches - bMatches;
        return a.name.localeCompare(b.name);
      });
    } else {
      recommendedPathways = await Pathway.find({ education_stage: user.education_stage })
        .populate('career_ids', 'title')
        .limit(6)
        .lean();
    }

    // Recommended resources matched to the student's missing skills & target careers
    const missingSkillIds = Array.from(
      new Set(
        savedCareersWithGap.flatMap((c) =>
          (c.skill_progress?.missing_skills || []).map((s) => s._id.toString())
        )
      )
    );

    const resourceOrClauses = [];
    if (missingSkillIds.length > 0) {
      resourceOrClauses.push({ skill_ids: { $in: missingSkillIds } });
    }
    if (targetIdsArray.length > 0) {
      resourceOrClauses.push({ career_ids: { $in: targetIdsArray } });
    }

    const recommendedResources = await Resource.find(
      resourceOrClauses.length > 0 ? { $or: resourceOrClauses } : {}
    )
      .populate('skill_ids', 'name level')
      .populate('career_ids', 'title')
      .limit(8)
      .lean();

    res.json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        education_stage: user.education_stage,
        my_skills: user.my_skills || []
      },
      saved_careers: savedCareersWithGap,
      latest_assessment: latestAssessment || null,
      recommended_pathways: recommendedPathways,
      recommended_resources: recommendedResources
    });
  } catch (err) {
    next(err);
  }
}

/**
 * PUT /api/users/me/stage (Protected)
 */
async function updateEducationStage(req, res, next) {
  try {
    const { education_stage } = req.body;
    if (!['Class 10', 'Class 12', 'UG'].includes(education_stage)) {
      return res.status(400).json({ message: 'Education stage must be Class 10, Class 12, or UG.' });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { education_stage },
      { new: true }
    ).select('-password');

    res.json({ user });
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/users/me/bookmarks/:careerId (Protected)
 * Toggles bookmark on a career.
 */
async function toggleBookmark(req, res, next) {
  try {
    const { careerId } = req.params;
    const careerExists = await Career.exists({ _id: careerId });
    if (!careerExists) {
      return res.status(404).json({ message: 'Career not found.' });
    }

    const user = await User.findById(req.user._id);
    const alreadySaved = user.saved_careers.some((id) => id.toString() === careerId);

    if (alreadySaved) {
      user.saved_careers = user.saved_careers.filter((id) => id.toString() !== careerId);
    } else {
      user.saved_careers.push(careerId);
    }

    await user.save();
    res.json({
      bookmarked: !alreadySaved,
      saved_careers: user.saved_careers
    });
  } catch (err) {
    next(err);
  }
}

/**
 * PUT /api/users/me/skills (Protected)
 * Replaces user's my_skills array or toggles a single skill_id.
 */
async function updateMySkills(req, res, next) {
  try {
    const { my_skills, toggle_skill_id } = req.body;
    const user = await User.findById(req.user._id);

    if (toggle_skill_id) {
      const exists = user.my_skills.some((id) => id.toString() === toggle_skill_id);
      if (exists) {
        user.my_skills = user.my_skills.filter((id) => id.toString() !== toggle_skill_id);
      } else {
        user.my_skills.push(toggle_skill_id);
      }
    } else if (Array.isArray(my_skills)) {
      user.my_skills = Array.from(new Set(my_skills));
    } else {
      return res.status(400).json({ message: 'Provide my_skills array or toggle_skill_id.' });
    }

    await user.save();
    const updated = await User.findById(user._id)
      .select('-password')
      .populate('my_skills', 'name category level description');

    res.json({
      my_skills: updated.my_skills
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getDashboard,
  updateEducationStage,
  toggleBookmark,
  updateMySkills
};
