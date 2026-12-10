const mongoose = require('mongoose');

const opportunitySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Opportunity title is required'],
      trim: true
    },
    company: {
      type: String,
      required: [true, 'Company or organization name is required'],
      trim: true
    },
    type: {
      type: String,
      enum: ['job', 'internship'],
      required: [true, 'Opportunity type is required']
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true
    },
    link: {
      type: String,
      required: [true, 'External application link is required'],
      trim: true
    },
    career_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Career',
      required: [true, 'Linked career is required'],
      index: true
    },
    status: {
      type: String,
      enum: ['pending', 'approved'],
      default: 'pending',
      index: true
    },
    stipend_or_salary: {
      type: String,
      trim: true,
      default: ''
    },
    // Future-ready metadata fields for NCS / external job-board API sync (no scraping)
    source: {
      type: String,
      enum: ['curated', 'ncs_api', 'partner_board', 'community'],
      default: 'curated'
    },
    external_id: {
      type: String,
      trim: true,
      default: null
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Opportunity', opportunitySchema);
