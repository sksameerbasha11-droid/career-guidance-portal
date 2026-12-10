const connectDB = require('../backend/src/database/connection');
const app = require('../backend/src/app');
const createMemoryApp = require('../backend/src/database/memoryApp');

/**
 * Vercel Serverless Function entrypoint handling all /api/* requests.
 * - If MONGODB_URI is set: connects to MongoDB via Mongoose.
 * - If MONGODB_URI is not set: serves the built-in seeded in-memory API (100% free, zero external DB setup).
 */
module.exports = async function handler(req, res) {
  if (!process.env.MONGODB_URI) {
    const memoryApp = createMemoryApp();
    return memoryApp(req, res);
  }

  try {
    await connectDB();
    return app(req, res);
  } catch (err) {
    console.error('Serverless API MongoDB error:', err);
    return res.status(500).json({
      message:
        'Database connection failed. Please confirm MONGODB_URI is valid or remove MONGODB_URI to run in built-in demo mode.'
    });
  }
};
