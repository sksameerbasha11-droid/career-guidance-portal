const express = require('express');
const {
  getCareers,
  getIndustrySummary,
  getCareerById,
  createCareer,
  updateCareer,
  deleteCareer
} = require('../controllers/careerController');
const { protect, optionalAuth, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/industries', getIndustrySummary);
router.get('/', optionalAuth, getCareers);
router.get('/:id', optionalAuth, getCareerById);
router.post('/', protect, authorize('admin'), createCareer);
router.put('/:id', protect, authorize('admin'), updateCareer);
router.delete('/:id', protect, authorize('admin'), deleteCareer);

module.exports = router;
