import { Request, Response, NextFunction } from 'express';
import * as serviceService from '../services/service.service';
import { createServiceSchema, updateServiceSchema } from '../schemas/service.schema';

export async function getAll(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const services = await serviceService.getAll();
    res.status(200).json(services);
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = req.params.id as string;
    const service = await serviceService.getById(id);
    res.status(200).json(service);
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const dto = createServiceSchema.parse(req.body);
    const userId = req.user!.sub;
    const service = await serviceService.create(dto, userId);
    res.status(201).json(service);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = req.params.id as string;
    const dto = updateServiceSchema.parse(req.body);
    const service = await serviceService.update(id, dto);
    res.status(200).json(service);
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = req.params.id as string;
    await serviceService.remove(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
