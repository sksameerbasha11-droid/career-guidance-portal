const Resource = require('../models/Resource');

/**
 * GET /api/resources
 * Filterable by career_id, skill_id, type, is_free, and search query q.
 */
async function getResources(req, res, next) {
  try {
    const { career_id, skill_id, type, is_free, q } = req.query;
    const filter = {};

    if (career_id) filter.career_ids = career_id;
    if (skill_id) filter.skill_ids = skill_id;
    if (type && type !== 'all') filter.type = type;
    if (is_free === 'true') filter.is_free = true;

    if (q && q.trim()) {
      const regex = new RegExp(q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [
        { title: regex },
        { description: regex },
        { provider: regex },
        { language: regex }
      ];
    }

    const resources = await Resource.find(filter)
      .populate('career_ids', 'title industry')
      .populate('skill_ids', 'name level category')
      .sort({ type: 1, title: 1 })
      .lean();

    res.json({ resources });
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/resources (Admin)
 */
async function createResource(req, res, next) {
  try {
    const resource = await Resource.create(req.body);
    const populated = await Resource.findById(resource._id)
      .populate('career_ids', 'title industry')
      .populate('skill_ids', 'name level category');
    res.status(201).json({ resource: populated });
  } catch (err) {
    next(err);
  }
}

/**
 * PUT /api/resources/:id (Admin)
 */
async function updateResource(req, res, next) {
  try {
    const resource = await Resource.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    })
      .populate('career_ids', 'title industry')
      .populate('skill_ids', 'name level category');

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found.' });
    }
    res.json({ resource });
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /api/resources/:id (Admin)
 */
async function deleteResource(req, res, next) {
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id);
    if (!resource) {
      return res.status(404).json({ message: 'Resource not found.' });
    }
    res.json({ message: 'Resource deleted successfully.' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getResources,
  createResource,
  updateResource,
  deleteResource
};
