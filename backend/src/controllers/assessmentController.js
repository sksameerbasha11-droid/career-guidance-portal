const Assessment = require('../models/Assessment');
const Career = require('../models/Career');
const { QUIZ_QUESTIONS, scoreAssessment } = require('../utils/assessmentScoring');

/**
 * GET /api/assessments/questions
 */
function getQuestions(_req, res) {
  res.json({ questions: QUIZ_QUESTIONS });
}

/**
 * POST /api/assessments/preview
 * Allows visitors to preview top 5 matches before registering/saving.
 */
async function previewAssessment(req, res, next) {
  try {
    const { responses } = req.body;
    if (!Array.isArray(responses) || responses.length === 0) {
      return res.status(400).json({ message: 'Please answer the assessment questions.' });
    }

    const careers = await Career.find({}).select('title industry salary_range interest_tags description').lean();
    const { topFive } = scoreAssessment(responses, careers);

    res.json({
      ranked_careers: topFive.map((item) => ({
        career_id: item.career,
        score: item.score,
        match_percentage: item.match_percentage,
        matched_tags: item.matched_tags
      }))
    });
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/assessments (Protected)
 * Scores answers against all careers' interest_tags, saves top 5 ranked careers.
 */
async function submitAssessment(req, res, next) {
  try {
    const { responses } = req.body;
    if (!Array.isArray(responses) || responses.length === 0) {
      return res.status(400).json({ message: 'Please answer the assessment questions.' });
    }

    const careers = await Career.find({}).select('title industry salary_range interest_tags description').lean();
    const { normalizedResponses, topFive } = scoreAssessment(responses, careers);

    if (normalizedResponses.length === 0) {
      return res.status(400).json({ message: 'No valid quiz responses provided.' });
    }

    const assessment = await Assessment.create({
      user_id: req.user._id,
      responses: normalizedResponses,
      ranked_careers: topFive.map((item) => ({
        career_id: item.career_id,
        score: item.score,
        match_percentage: item.match_percentage,
        matched_tags: item.matched_tags
      }))
    });

    const populated = await Assessment.findById(assessment._id)
      .populate('ranked_careers.career_id', 'title industry salary_range interest_tags description')
      .lean();

    res.status(201).json({ assessment: populated });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/assessments/latest (Protected)
 */
async function getLatestAssessment(req, res, next) {
  try {
    const assessment = await Assessment.findOne({ user_id: req.user._id })
      .sort({ createdAt: -1 })
      .populate('ranked_careers.career_id', 'title industry salary_range interest_tags description')
      .lean();

    res.json({ assessment: assessment || null });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getQuestions,
  previewAssessment,
  submitAssessment,
  getLatestAssessment
};
