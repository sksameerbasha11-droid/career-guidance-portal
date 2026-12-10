const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Resource title is required'],
      trim: true
    },
    description: {
      type: String,
      trim: true,
      default: ''
    },
    provider: {
      type: String,
      required: [true, 'Provider or channel name is required'],
      trim: true
    },
    type: {
      type: String,
      enum: ['youtube', 'course', 'documentation', 'practice', 'govt_portal'],
      required: [true, 'Resource type is required'],
      index: true
    },
    url: {
      type: String,
      required: [true, 'Resource URL is required'],
      trim: true
    },
    language: {
      type: String,
      trim: true,
      default: 'English'
    },
    is_free: {
      type: Boolean,
      default: true
    },
    career_ids: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Career',
        index: true
      }
    ],
    skill_ids: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Skill',
        index: true
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Resource', resourceSchema);
