import mongoose from 'mongoose';
import { ENV } from './env.js';
import { logger } from '../utils/logger.js';

// Setup Mongoose connection event listeners
mongoose.connection.on('connected', () => {
  logger.info(`MongoDB Connection Status: CONNECTED (${mongoose.connection.host}/${mongoose.connection.name})`);
});

mongoose.connection.on('error', (err) => {
  logger.error(`MongoDB Connection Error: ${err.message}`);
});

mongoose.connection.on('disconnected', () => {
  logger.warn('MongoDB Connection Status: DISCONNECTED');
});

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(ENV.MONGO_URI, {
      autoIndex: true,
      serverSelectionTimeoutMS: 4000
    });
    return conn;
  } catch (error) {
    logger.warn(`Initial MongoDB connection failed (${error.message}). Will retry automatically in background.`);
  }
};

export default connectDB;
