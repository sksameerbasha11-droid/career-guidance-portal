const express = require('express');
const {
  getOpportunities,
  createOpportunity,
  updateOpportunity,
  updateOpportunityStatus,
  deleteOpportunity
} = require('../controllers/opportunityController');
const { protect, optionalAuth, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', optionalAuth, getOpportunities);
router.post('/', protect, authorize('admin'), createOpportunity);
router.put('/:id', protect, authorize('admin'), updateOpportunity);
router.patch('/:id/status', protect, authorize('admin'), updateOpportunityStatus);
router.delete('/:id', protect, authorize('admin'), deleteOpportunity);

module.exports = router;
