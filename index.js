import 'dotenv/config';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import morgan from 'morgan';

import config from './src/config/index.js';
import corsMiddleware from './src/middlewares/cors.js'
import orderRoutes from './src/routes/orderRoutes.js'
import httpErrorHandler from './src/utils/httpErrorHandler.js';
import logger from './src/utils/logger.js';

const app = express();

// ===================== MIDDLEWARES =====================
app.use(helmet());
app.use(morgan(config.nodeEnv === 'production' ? 'common' : 'dev'));
app.use(express.json());
app.use(corsMiddleware);

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { success: false, message: "Too many requests, please try again later." }
});

app.use(limiter);

// ===================== ROUTES =====================
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: `${config.appName} is running successfully`,
    version: config.version,
    environment: config.nodeEnv
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: config.appName,
    version: config.version,
    environment: config.nodeEnv,
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

app.use('/orders', orderRoutes);

// ===================== GLOBAL ERROR HANDLING =====================
app.use((err, req, res, next) => {
  logger.error('-> Global Error:', err);
  return httpErrorHandler.sendError(res, "Internal server error", err);
});

// ===================== START SERVER =====================
app.listen(config.port, () => {
  logger.info(`-> ${config.appName} running on http://localhost:${config.port}`);
  logger.info(`-> Environment: ${config.nodeEnv}`);
});
