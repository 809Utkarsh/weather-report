import express, { Application } from 'express';
import cors from 'cors';
import { config } from './config';
import { requestLogger } from './middlewares/requestLogger';
import { errorHandler } from './middlewares/errorHandler';
import routes from './routes';

const app: Application = express();

// Middleware
app.use(
  cors({
    origin: config.frontendUrl,
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

// Routes
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Warden Weather Test: OK',
    version: '1.0.0',
  });
});

app.use('/api', routes);

// Error handling
app.use(errorHandler);

export default app;
