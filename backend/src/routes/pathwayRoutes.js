const express = require('express');
const {
  getPathways,
  createPathway,
  updatePathway,
  deletePathway
} = require('../controllers/pathwayController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', getPathways);
router.post('/', protect, authorize('admin'), createPathway);
router.put('/:id', protect, authorize('admin'), updatePathway);
router.delete('/:id', protect, authorize('admin'), deletePathway);

module.exports = router;
