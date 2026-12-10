const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Skill name is required'],
      unique: true,
      trim: true
    },
    category: {
      type: String,
      enum: ['technical', 'soft'],
      required: [true, 'Skill category is required']
    },
    level: {
      type: String,
      enum: ['foundational', 'intermediate', 'advanced'],
      required: [true, 'Skill level is required']
    },
    description: {
      type: String,
      trim: true,
      default: ''
    },
    career_ids: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Career'
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Skill', skillSchema);
