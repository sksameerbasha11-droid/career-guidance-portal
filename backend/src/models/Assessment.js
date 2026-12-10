const mongoose = require('mongoose');

const assessmentSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    responses: [
      {
        question_id: { type: String, required: true },
        question_text: { type: String, required: true },
        selected_option: { type: String, required: true },
        matched_tags: { type: [String], default: [] }
      }
    ],
    ranked_careers: [
      {
        career_id: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Career',
          required: true
        },
        score: { type: Number, required: true },
        match_percentage: { type: Number, required: true },
        matched_tags: { type: [String], default: [] }
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Assessment', assessmentSchema);
