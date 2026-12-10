const mongoose = require('mongoose');
const Skill = require('../models/Skill');
const Career = require('../models/Career');
const Resource = require('../models/Resource');
const User = require('../models/User');

async function syncSkillCareers(skillId, careerIds) {
  const validIds = (careerIds || []).map((id) => new mongoose.Types.ObjectId(id));

  await Career.updateMany(
    { skills: skillId, _id: { $nin: validIds } },
    { $pull: { skills: skillId } }
  );

  if (validIds.length > 0) {
    await Career.updateMany(
      { _id: { $in: validIds } },
      { $addToSet: { skills: skillId } }
    );
  }
}

/**
 * GET /api/skills
 */
async function getSkills(req, res, next) {
  try {
    const { category, level, q } = req.query;
    const filter = {};
    if (category && category !== 'all') filter.category = category;
    if (level && level !== 'all') filter.level = level;
    if (q && q.trim()) {
      const regex = new RegExp(q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ name: regex }, { description: regex }];
    }

    const skills = await Skill.find(filter)
      .populate('career_ids', 'title industry')
      .sort({ level: 1, name: 1 })
      .lean();

    res.json({ skills });
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/skills (Admin)
 */
async function createSkill(req, res, next) {
  try {
    const { name, category, level, description, career_ids } = req.body;
    const skill = await Skill.create({
      name,
      category,
      level,
      description: description || '',
      career_ids: Array.isArray(career_ids) ? career_ids : []
    });

    await syncSkillCareers(skill._id, skill.career_ids);
    const populated = await Skill.findById(skill._id).populate('career_ids', 'title industry');
    res.status(201).json({ skill: populated });
  } catch (err) {
    next(err);
  }
}

/**
 * PUT /api/skills/:id (Admin)
 */
async function updateSkill(req, res, next) {
  try {
    const { id } = req.params;
    const skill = await Skill.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });
    if (!skill) {
      return res.status(404).json({ message: 'Skill not found.' });
    }

    if (Array.isArray(req.body.career_ids)) {
      await syncSkillCareers(skill._id, skill.career_ids);
    }

    const populated = await Skill.findById(skill._id).populate('career_ids', 'title industry');
    res.json({ skill: populated });
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /api/skills/:id (Admin)
 */
async function deleteSkill(req, res, next) {
  try {
    const { id } = req.params;
    const skill = await Skill.findByIdAndDelete(id);
    if (!skill) {
      return res.status(404).json({ message: 'Skill not found.' });
    }

    await Promise.all([
      Career.updateMany({ skills: skill._id }, { $pull: { skills: skill._id } }),
      Resource.updateMany({ skill_ids: skill._id }, { $pull: { skill_ids: skill._id } }),
      User.updateMany({ my_skills: skill._id }, { $pull: { my_skills: skill._id } })
    ]);

    res.json({ message: 'Skill deleted successfully.' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getSkills,
  createSkill,
  updateSkill,
  deleteSkill
};
