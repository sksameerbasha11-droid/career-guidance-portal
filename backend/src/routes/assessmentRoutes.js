const express = require('express');
const {
  getQuestions,
  previewAssessment,
  submitAssessment,
  getLatestAssessment
} = require('../controllers/assessmentController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/questions', getQuestions);
router.post('/preview', previewAssessment);
router.post('/', protect, submitAssessment);
router.get('/latest', protect, getLatestAssessment);

module.exports = router;
