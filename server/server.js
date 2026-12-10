import express from 'express';
import http from 'http';
import helmet from 'helmet';
import morgan from 'morgan';
import { ENV } from './config/env.js';
import { configureCors } from './config/cors.js';
import { connectDB } from './config/db.js';
import { logger } from './utils/logger.js';
import { notFoundHandler, errorHandler } from './middleware/errorMiddleware.js';

// Route Imports
import healthRoutes from './routes/healthRoutes.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import supplierRoutes from './routes/supplierRoutes.js';

// Initialize Express App
const app = express();
const server = http.createServer(app);

// Security & Utility Middlewares
app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(configureCors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request Logging
if (ENV.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Welcome Root Route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Smart Inventory Analytics System - Backend API Server is running',
    version: '1.0.0',
    documentation: '/api/health',
    endpoints: {
      auth: '/api/auth',
      health: '/api/health',
      products: '/api/products',
      suppliers: '/api/suppliers'
    }
  });
});

// API Routes
app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/suppliers', supplierRoutes);

// 404 & Centralized Error Handlers
app.use(notFoundHandler);
app.use(errorHandler);

// Start Server & Connect Database
server.listen(ENV.PORT, () => {
  logger.info(`==========================================================`);
  logger.info(`🚀 Smart Inventory Backend Server running in [${ENV.NODE_ENV}] mode`);
  logger.info(`📡 Listening on: http://localhost:${ENV.PORT}`);
  logger.info(`🩺 Health Check: http://localhost:${ENV.PORT}/api/health`);
  logger.info(`🔐 Auth API: http://localhost:${ENV.PORT}/api/auth`);
  logger.info(`📦 Products API: http://localhost:${ENV.PORT}/api/products`);
  logger.info(`🚚 Suppliers API: http://localhost:${ENV.PORT}/api/suppliers`);
  logger.info(`==========================================================`);
  
  // Initiate Database Connection
  connectDB();
});

export { app, server };
