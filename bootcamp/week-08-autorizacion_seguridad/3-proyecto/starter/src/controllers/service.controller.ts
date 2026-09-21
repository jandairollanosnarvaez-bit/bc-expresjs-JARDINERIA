import { Request, Response, NextFunction } from 'express';
import * as serviceService from '../services/service.service.js';
import { createServiceSchema, updateServiceSchema } from '../schemas/service.schema.js';
import { AppError } from '../errors/AppError.js';

export async function getServices(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const services = await serviceService.findAll();
    res.json({ data: services, total: services.length });
  } catch (err) {
    next(err);
  }
}

export async function getServiceById(req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> {
  try {
    const service = await serviceService.findById(req.params.id);
    if (!service) throw new AppError(404, 'Service not found');
    res.json({ data: service });
  } catch (err) {
    next(err);
  }
}

export async function createService(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.user) throw new AppError(401, 'Not authenticated');
    const { body } = createServiceSchema.parse({ body: req.body });
    const service = await serviceService.create(body, req.user.sub);
    res.status(201).json({ message: 'Service created', data: service });
  } catch (err) {
    next(err);
  }
}

export async function updateService(req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.user) throw new AppError(401, 'Not authenticated');
    const { body } = updateServiceSchema.parse({ body: req.body });
    const service = await serviceService.update(req.params.id, body, req.user.sub, req.user.role);
    if (!service) throw new AppError(404, 'Service not found');
    res.json({ message: 'Service updated', data: service });
  } catch (err) {
    next(err);
  }
}

export async function deleteService(req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> {
  try {
    const service = await serviceService.remove(req.params.id);
    if (!service) throw new AppError(404, 'Service not found');
    res.json({ message: 'Service deleted' });
  } catch (err) {
    next(err);
  }
}
