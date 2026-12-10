const User = require('../models/User');
const Career = require('../models/Career');
const Skill = require('../models/Skill');
const Pathway = require('../models/Pathway');
const Opportunity = require('../models/Opportunity');
const Resource = require('../models/Resource');
const Assessment = require('../models/Assessment');

/**
 * GET /api/admin/analytics (Admin only)
 * Returns platform counts, user stage breakdown, most viewed careers, and most bookmarked careers.
 */
async function getAnalytics(_req, res, next) {
  try {
    const [
      totalUsers,
      totalStudents,
      totalCareers,
      totalSkills,
      totalPathways,
      totalOpportunities,
      pendingOpportunities,
      approvedOpportunities,
      totalResources,
      totalAssessments,
      stageBreakdown,
      mostViewedCareers,
      mostBookmarkedAgg
    ] = await Promise.all([
      User.countDocuments({}),
      User.countDocuments({ role: 'student' }),
      Career.countDocuments({}),
      Skill.countDocuments({}),
      Pathway.countDocuments({}),
      Opportunity.countDocuments({}),
      Opportunity.countDocuments({ status: 'pending' }),
      Opportunity.countDocuments({ status: 'approved' }),
      Resource.countDocuments({}),
      Assessment.countDocuments({}),
      User.aggregate([
        { $match: { role: 'student' } },
        { $group: { _id: '$education_stage', count: { $sum: 1 } } }
      ]),
      Career.find({})
        .select('title industry views_count salary_range')
        .sort({ views_count: -1, title: 1 })
        .limit(8)
        .lean(),
      User.aggregate([
        { $unwind: '$saved_careers' },
        { $group: { _id: '$saved_careers', bookmark_count: { $sum: 1 } } },
        { $sort: { bookmark_count: -1 } },
        { $limit: 8 },
        {
          $lookup: {
            from: 'careers',
            localField: '_id',
            foreignField: '_id',
            as: 'career'
          }
        },
        { $unwind: '$career' },
        {
          $project: {
            _id: '$career._id',
            title: '$career.title',
            industry: '$career.industry',
            bookmark_count: 1
          }
        }
      ])
    ]);

    res.json({
      totals: {
        users: totalUsers,
        students: totalStudents,
        careers: totalCareers,
        skills: totalSkills,
        pathways: totalPathways,
        opportunities: totalOpportunities,
        pending_opportunities: pendingOpportunities,
        approved_opportunities: approvedOpportunities,
        resources: totalResources,
        assessments: totalAssessments
      },
      students_by_stage: stageBreakdown.map((item) => ({
        stage: item._id,
        count: item.count
      })),
      most_viewed_careers: mostViewedCareers,
      most_bookmarked_careers: mostBookmarkedAgg
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAnalytics
};
