const mongoose = require('mongoose');

const pathwaySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Pathway name is required'],
      trim: true
    },
    type: {
      type: String,
      enum: ['degree', 'diploma', 'certification'],
      required: [true, 'Pathway type is required']
    },
    duration: {
      type: String,
      required: [true, 'Duration is required'],
      trim: true
    },
    entrance_requirements: {
      type: String,
      required: [true, 'Entrance requirements are required'],
      trim: true
    },
    region_availability: {
      type: String,
      required: [true, 'Region availability is required'],
      trim: true
    },
    education_stage: {
      type: String,
      enum: ['Class 10', 'Class 12', 'UG'],
      required: [true, 'Education stage is required'],
      index: true
    },
    career_ids: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Career',
        index: true
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Pathway', pathwaySchema);
