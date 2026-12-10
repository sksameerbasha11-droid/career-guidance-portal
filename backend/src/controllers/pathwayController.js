const Pathway = require('../models/Pathway');

/**
 * GET /api/pathways
 */
async function getPathways(req, res, next) {
  try {
    const { education_stage, type, career_id } = req.query;
    const filter = {};
    if (education_stage && education_stage !== 'all') filter.education_stage = education_stage;
    if (type && type !== 'all') filter.type = type;
    if (career_id) filter.career_ids = career_id;

    const pathways = await Pathway.find(filter)
      .populate('career_ids', 'title industry')
      .sort({ education_stage: 1, name: 1 })
      .lean();

    res.json({ pathways });
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/pathways (Admin)
 */
async function createPathway(req, res, next) {
  try {
    const pathway = await Pathway.create(req.body);
    const populated = await Pathway.findById(pathway._id).populate('career_ids', 'title industry');
    res.status(201).json({ pathway: populated });
  } catch (err) {
    next(err);
  }
}

/**
 * PUT /api/pathways/:id (Admin)
 */
async function updatePathway(req, res, next) {
  try {
    const pathway = await Pathway.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate('career_ids', 'title industry');

    if (!pathway) {
      return res.status(404).json({ message: 'Pathway not found.' });
    }
    res.json({ pathway });
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /api/pathways/:id (Admin)
 */
async function deletePathway(req, res, next) {
  try {
    const pathway = await Pathway.findByIdAndDelete(req.params.id);
    if (!pathway) {
      return res.status(404).json({ message: 'Pathway not found.' });
    }
    res.json({ message: 'Pathway deleted successfully.' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getPathways,
  createPathway,
  updatePathway,
  deletePathway
};
