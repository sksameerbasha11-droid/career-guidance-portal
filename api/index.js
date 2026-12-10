const connectDB = require('../backend/src/database/connection');
const app = require('../backend/src/app');

/**
 * Vercel Serverless Function entrypoint handling all /api/* requests.
 */
module.exports = async function handler(req, res) {
  try {
    await connectDB();
    return app(req, res);
  } catch (err) {
    console.error('Serverless API error:', err);
    return res.status(500).json({
      message:
        'Database connection failed. Please confirm MONGODB_URI is configured in Vercel Environment Variables.'
    });
  }
};
