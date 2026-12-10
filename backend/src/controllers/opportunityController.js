const Opportunity = require('../models/Opportunity');

/**
 * GET /api/opportunities
 * Public requests see only approved opportunities.
 * Admin requests (when ?include_all=1 and role === 'admin') see both pending and approved.
 */
async function getOpportunities(req, res, next) {
  try {
    const { type, career_id, status, q, include_all } = req.query;
    const filter = {};

    const isAdmin = req.user && req.user.role === 'admin';
    if (isAdmin && include_all === '1') {
      if (status && ['pending', 'approved'].includes(status)) {
        filter.status = status;
      }
    } else {
      filter.status = 'approved';
    }

    if (type && ['job', 'internship'].includes(type)) {
      filter.type = type;
    }
    if (career_id) {
      filter.career_id = career_id;
    }
    if (q && q.trim()) {
      const regex = new RegExp(q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ title: regex }, { company: regex }, { location: regex }];
    }

    const opportunities = await Opportunity.find(filter)
      .populate('career_id', 'title industry')
      .sort({ status: -1, createdAt: -1 })
      .lean();

    res.json({ opportunities });
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/opportunities (Admin)
 * Future extension point: external NCS / partner API sync jobs can insert with
 * source: 'ncs_api' and external_id for deduplicated moderation.
 */
async function createOpportunity(req, res, next) {
  try {
    const payload = { ...req.body };
    if (!payload.status) payload.status = 'pending';
    const opportunity = await Opportunity.create(payload);
    const populated = await Opportunity.findById(opportunity._id).populate('career_id', 'title industry');
    res.status(201).json({ opportunity: populated });
  } catch (err) {
    next(err);
  }
}

/**
 * PUT /api/opportunities/:id (Admin)
 */
async function updateOpportunity(req, res, next) {
  try {
    const opportunity = await Opportunity.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate('career_id', 'title industry');

    if (!opportunity) {
      return res.status(404).json({ message: 'Opportunity not found.' });
    }
    res.json({ opportunity });
  } catch (err) {
    next(err);
  }
}

/**
 * PATCH /api/opportunities/:id/status (Admin)
 * Approve or set listing back to pending.
 */
async function updateOpportunityStatus(req, res, next) {
  try {
    const { status } = req.body;
    if (!['pending', 'approved'].includes(status)) {
      return res.status(400).json({ message: 'Status must be either pending or approved.' });
    }

    const opportunity = await Opportunity.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('career_id', 'title industry');

    if (!opportunity) {
      return res.status(404).json({ message: 'Opportunity not found.' });
    }
    res.json({ opportunity });
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /api/opportunities/:id (Admin)
 */
async function deleteOpportunity(req, res, next) {
  try {
    const opportunity = await Opportunity.findByIdAndDelete(req.params.id);
    if (!opportunity) {
      return res.status(404).json({ message: 'Opportunity not found.' });
    }
    res.json({ message: 'Opportunity deleted successfully.' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getOpportunities,
  createOpportunity,
  updateOpportunity,
  updateOpportunityStatus,
  deleteOpportunity
};
