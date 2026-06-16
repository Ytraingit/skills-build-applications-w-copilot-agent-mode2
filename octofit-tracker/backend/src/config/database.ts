import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const mongodbUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit';
    await mongoose.connect(mongodbUri);
    console.log('✓ MongoDB connected successfully');
    console.log(`  Database: octofit_db`);
    console.log(`  URI: ${mongodbUri}`);
  } catch (error) {
    console.error('✗ MongoDB connection failed:', error);
    process.exit(1);
  }
};

export const disconnectDB = async () => {
  try {
    await mongoose.disconnect();
    console.log('✓ MongoDB disconnected');
  } catch (error) {
    console.error('✗ MongoDB disconnect failed:', error);
  }
};
