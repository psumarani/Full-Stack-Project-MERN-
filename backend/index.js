import dotenv from 'dotenv';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import fs from 'fs';
import yaml from 'js-yaml';
import swaggerUi from 'swagger-ui-express';

dotenv.config();

const app = express();
import config from './config/index.js';

const { PORT, MONGO_URI, ALLOWED_ORIGINS } = config;

app.use(helmet());
app.use(morgan('tiny'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: ALLOWED_ORIGINS }));

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use(limiter);

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Connected to mongodb');
  })
  .catch((err) => {
    console.error('Error in mongodb connection', err);
  });

// create schema for restaurant (collection)
// creating a validation schema for restaurant collection
// load models
// mount routers
import cartRouter from './routes/cart.js';
import menuRouter from './routes/menu.js';
import ordersRouter from './routes/orders.js';
import productsRouter from './routes/products.js';
import { home, loginNotImplemented, enquiry } from './controllers/miscController.js';

app.use('/', cartRouter);
app.use('/', menuRouter);
app.use('/', ordersRouter);
app.use('/', productsRouter);

// define routes for our application
app.get('/', home);
app.get('/login', loginNotImplemented);
app.get('/enquiry', enquiry);

// Serve OpenAPI docs (Swagger UI)
try {
  const specPath = new URL('./openapi.yaml', import.meta.url);
  const specString = fs.readFileSync(specPath, 'utf8');
  const openapiSpec = yaml.load(specString);
  app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapiSpec));
} catch (err) {
  console.warn('Could not load OpenAPI spec for Swagger UI:', err.message);
}

// Central error handler
import errorHandler from './middlewares/errorHandler.js';

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
