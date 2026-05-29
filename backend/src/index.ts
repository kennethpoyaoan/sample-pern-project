import dotenv from 'dotenv';
// Load environment variables FIRST, before any other imports
dotenv.config();

import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { validateEnv } from './utils/env';
import { errorHandler, notFoundHandler } from './middleware/error';
import usersRouter from './routes/users';

// Validate environment variables
const env = validateEnv();

const app: Application = express();
const PORT = env.PORT;

// Middleware
app.use(helmet()); // Security headers
app.use(cors({
  origin: env.CORS_ORIGIN,
  credentials: true,
}));
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies
app.use(morgan('dev')); // HTTP request logger

// Health check route
app.get('/health', (_req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    environment: env.NODE_ENV 
  });
});

// API Routes
app.use('/api/users', usersRouter);

// API base route
app.get('/api', (_req, res) => {
  res.json({ 
    message: 'PERN Stack API',
    version: '1.0.0',
  });
});

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Environment: ${env.NODE_ENV}`);
  console.log(`🔗 Health check: http://localhost:${PORT}/health`);
});

export default app;
