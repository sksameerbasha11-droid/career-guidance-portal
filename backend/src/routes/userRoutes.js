const express = require('express');
const {
  getDashboard,
  updateEducationStage,
  toggleBookmark,
  updateMySkills
} = require('../controllers/userController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/me/dashboard', getDashboard);
router.put('/me/stage', updateEducationStage);
router.post('/me/bookmarks/:careerId', toggleBookmark);
router.put('/me/skills', updateMySkills);

module.exports = router;
