import { Router } from 'express';
import * as store from '../store.js';
import type { CreateServiceDto, UpdateServiceDto } from '../types.js';

export const servicesRouter = Router();

servicesRouter.get('/', (_req, res) => {
  res.json(store.getAll());
});

servicesRouter.get('/:id', (req, res) => {
  const service = store.getById(Number(req.params.id));
  if (!service) {
    res.status(404).json({ error: 'Service not found' });
    return;
  }
  res.json(service);
});

servicesRouter.post('/', (req, res) => {
  const dto: CreateServiceDto = req.body;
  const newService = store.create(dto);
  res.status(201).json(newService);
});

servicesRouter.put('/:id', (req, res) => {
  const dto: UpdateServiceDto = req.body;
  const updated = store.update(Number(req.params.id), dto);
  if (!updated) {
    res.status(404).json({ error: 'Service not found' });
    return;
  }
  res.json(updated);
});

servicesRouter.delete('/:id', (req, res) => {
  const success = store.remove(Number(req.params.id));
  if (!success) {
    res.status(404).json({ error: 'Service not found' });
    return;
  }
  res.status(204).send();
});