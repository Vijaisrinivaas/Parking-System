import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env';
import { connectDatabase } from './config/db';
import authRoutes from './routes/auth.routes';
import adminRoutes from './routes/admin.routes';
import providerRoutes from './routes/provider.routes';
import siteRoutes from './routes/site.routes';
import slotRoutes from './routes/slot.routes';
import pricingRoutes from './routes/pricing.routes';
import { errorMiddleware } from './middleware/error.middleware';

const app = express();

app.use(helmet());
app.use(cors({ origin: env.corsOrigin, credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/admins', adminRoutes);
app.use('/api/providers', providerRoutes);
app.use('/api', slotRoutes);
app.use('/api/sites', siteRoutes);
app.use('/api/pricing', pricingRoutes);

app.use((_req, res) => {
  res.status(404).json({ message: 'Route not found', code: 'NOT_FOUND', status: 404 });
});
app.use(errorMiddleware);

async function start() {
  await connectDatabase();
  app.listen(env.port, () => console.log(`V-Accel backend listening on port ${env.port}`));
}

start().catch((error) => {
  console.error('Failed to start server', error);
  process.exit(1);
});
