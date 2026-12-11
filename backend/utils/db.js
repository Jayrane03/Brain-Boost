const mongoose = require('mongoose');

const connectDB = async () => {
  const primaryUri = process.env.MONGODB_URI;
  const localUri = process.env.LOCAL_MONGODB_URI || 'mongodb://127.0.0.1:27017/brainboost';

  if (!primaryUri && !localUri) {
    throw new Error('MONGODB_URI is not defined in environment variables');
  }

  if (primaryUri) {
    try {
      await mongoose.connect(primaryUri, {
        serverSelectionTimeoutMS: 4500,
      });
      console.log('✅ MongoDB connected (primary URI)');
      return;
    } catch (primaryError) {
      console.warn('⚠️ Primary MongoDB URI unavailable:', primaryError.message);
      if (process.env.NODE_ENV === 'production' && !process.env.LOCAL_MONGODB_URI) {
        throw primaryError;
      }
      console.log('🔄 Falling back to local MongoDB:', localUri);
    }
  }

  try {
    await mongoose.connect(localUri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('✅ MongoDB connected (local URI)');
  } catch (localError) {
    console.error('❌ MongoDB connection failed:', localError.message);
    process.exit(1);
  }
};

module.exports = connectDB;
