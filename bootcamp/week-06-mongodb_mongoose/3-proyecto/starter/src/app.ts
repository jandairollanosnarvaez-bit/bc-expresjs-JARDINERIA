// ============================================
// app.ts — Configuracion de Express
// Dominio: Empresa de jardineria
// ============================================

import express from 'express';
import gardenServiceRouter from './routes/gardenService.routes';
import appointmentRouter from './routes/appointment.routes';
import { errorHandler } from './middlewares/errorHandler';
import { notFound } from './middlewares/notFound';

export const app = express();

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/v1/garden-services', gardenServiceRouter);
app.use('/api/v1/appointments', appointmentRouter);

app.use(notFound);
app.use(errorHandler);
