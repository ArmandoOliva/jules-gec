import express, { Application, Request, Response } from 'express';
import dotenv from 'dotenv';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import winston from 'winston';
import { createNamespace } from 'cls-hooked';

// Load environment variables
dotenv.config();

// Create a namespace for request context
const namespace = createNamespace('request');

const app: Application = express();
const port = process.env.PORT || 3000;

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN,
}));
app.use(rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
}));

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request ID middleware
app.use((req, res, next) => {
  namespace.run(() => {
    namespace.set('reqId', Date.now());
    next();
  });
});

// Logger setup
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' }),
  ],
});

import authRoutes from './modules/auth/routes';

// Routes
app.use('/auth', authRoutes);

app.get('/', (req: Request, res: Response) => {
  res.send('Guardian Escolar API');
});

// Centralized error handling
app.use((err: Error, req: Request, res: Response, next: Function) => {
  logger.error(err.message, { reqId: namespace.get('reqId'), stack: err.stack });
  res.status(500).send('Something broke!');
});

app.listen(port, () => {
  logger.info(`Server is running on port ${port}`);
});
