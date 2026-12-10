const mongoose = require('mongoose');

let cached = global.__careerPortalMongoose;
if (!cached) {
  cached = global.__careerPortalMongoose = { conn: null, promise: null };
}

/**
 * Connect to MongoDB using MONGODB_URI with connection caching for serverless environments.
 */
async function connectDB(uri) {
  const mongoUri = uri || process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/career_portal';

  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    mongoose.set('strictQuery', true);
    cached.promise = mongoose
      .connect(mongoUri, {
        bufferCommands: false
      })
      .then((m) => m);
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null;
    throw err;
  }

  return cached.conn;
}

module.exports = connectDB;
