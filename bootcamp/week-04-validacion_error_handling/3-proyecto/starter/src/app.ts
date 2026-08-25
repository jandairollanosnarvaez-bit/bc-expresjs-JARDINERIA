// ============================================
// APP — configuración de Express
// Dominio: Empresa de Jardinería
// Recursos: Clients, Workers, Services, Schedules
// ============================================
import express from 'express';
import { morganMiddleware } from './config/logger';
import clientsRouter from './routes/clients.routes';
import workersRouter from './routes/workers.routes';
import servicesRouter from './routes/services.routes';
import schedulesRouter from './routes/schedules.routes';
import { notFound } from './middlewares/notFound';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

// 1. Middlewares generales
app.use(express.json());
app.use(morganMiddleware);

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', week: '04', project: 'validacion-errores-jardineria' });
});

// 2. Rutas del dominio
app.use('/api/v1/clients', clientsRouter);
app.use('/api/v1/workers', workersRouter);
app.use('/api/v1/services', servicesRouter);
app.use('/api/v1/schedules', schedulesRouter);

// 3. Rutas no encontradas (DESPUÉS de todas las rutas)
app.use(notFound);

// 4. Manejador global de errores (ÚLTIMO middleware, 4 params)
app.use(errorHandler);

export default app;
