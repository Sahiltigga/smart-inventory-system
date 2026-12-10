import express from 'express';
import mongoose from 'mongoose';
import { ENV } from '../config/env.js';

const router = express.Router();

/**
 * @route   GET /api/health
 * @desc    System Health & Service Connectivity Check
 * @access  Public
 */
router.get('/', (req, res) => {
  const mongoStatus = mongoose.connection.readyState;
  const mongoStatusMap = {
    0: 'Disconnected',
    1: 'Connected',
    2: 'Connecting',
    3: 'Disconnecting'
  };

  const isConnected = mongoStatus === 1;

  res.status(200).json({
    success: true,
    status: isConnected ? 'healthy' : (mongoStatus === 2 ? 'connecting' : 'degraded'),
    service: 'Smart Inventory Analytics - Node.js Core Backend',
    timestamp: new Date().toISOString(),
    uptime: `${Math.floor(process.uptime())}s`,
    environment: ENV.NODE_ENV,
    services: {
      mongodb: {
        status: mongoStatusMap[mongoStatus] || 'Unknown',
        connected: isConnected,
        uri: ENV.MONGO_URI.replace(/\/\/.*@/, '//***:***@') // Mask credentials if present
      },
      aiService: {
        targetUrl: ENV.AI_SERVICE_URL
      }
    }
  });
});

export default router;
