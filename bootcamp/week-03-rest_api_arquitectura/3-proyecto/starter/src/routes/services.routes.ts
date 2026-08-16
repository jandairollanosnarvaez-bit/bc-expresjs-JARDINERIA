// ============================================
// ROUTES — Mapeo de URLs a controllers
// Dominio: Empresa de Jardinería — Recurso: Service
// ============================================
// Las rutas solo conectan: URL + Método HTTP → función del controller.
// No contienen lógica ni acceden a servicios directamente.

import { Router } from 'express';
import * as controller from '../controllers/services.controller';

export const servicesRouter = Router();

servicesRouter.get('/', controller.getAll);
servicesRouter.get('/:id', controller.getById);
servicesRouter.post('/', controller.create);
servicesRouter.put('/:id', controller.update);
servicesRouter.delete('/:id', controller.remove);
