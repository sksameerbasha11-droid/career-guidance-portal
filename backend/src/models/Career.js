const mongoose = require('mongoose');

const careerSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Career title is required'],
      unique: true,
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true
    },
    industry: {
      type: String,
      required: [true, 'Industry is required'],
      trim: true,
      index: true
    },
    daily_responsibilities: {
      type: [String],
      default: []
    },
    work_environment: {
      type: String,
      required: [true, 'Work environment is required'],
      trim: true
    },
    salary_range: {
      type: String,
      required: [true, 'Salary range is required'],
      trim: true
    },
    growth_outlook: {
      type: String,
      required: [true, 'Growth outlook is required'],
      trim: true
    },
    interest_tags: {
      type: [String],
      default: [],
      index: true
    },
    skills: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Skill'
      }
    ],
    views_count: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

careerSchema.index({ title: 'text', description: 'text', industry: 'text', interest_tags: 'text' });

module.exports = mongoose.model('Career', careerSchema);
