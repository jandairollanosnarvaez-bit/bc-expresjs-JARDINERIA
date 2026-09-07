// src/controllers/clients.controller.ts — Capa HTTP del recurso Client

import { Request, Response, NextFunction } from 'express';
import * as service from '../services/clients.service';
import { createClientSchema, updateClientSchema } from '../schemas/client.schema';

export async function getAll(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    res.json(await service.listClients());
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> {
  try {
    res.json(await service.getClient(req.params['id']));
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = createClientSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ status: 'error', message: parsed.error.flatten() });
      return;
    }
    res.status(201).json(await service.createClient(parsed.data));
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = updateClientSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ status: 'error', message: parsed.error.flatten() });
      return;
    }
    res.json(await service.updateClient(req.params['id'], parsed.data));
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> {
  try {
    await service.deleteClient(req.params['id']);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
