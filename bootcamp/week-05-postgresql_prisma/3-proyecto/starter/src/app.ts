// src/app.ts — Configuración de la aplicación Express (Empresa de Jardinería)

import express from 'express';
import servicesRouter from './routes/services.routes';
import clientsRouter from './routes/clients.routes';
import { errorHandler } from './middlewares/errorHandler';
import { notFound } from './middlewares/notFound';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/v1/services', servicesRouter);
app.use('/api/v1/clients', clientsRouter);

app.use(notFound);
app.use(errorHandler);

export { app };
