// ============================================
// CONTROLLER — Interfaz HTTP
// Dominio: Empresa de Jardinería — Recurso: Service
// ============================================
// Reglas de esta capa:
// - Exactamente 3 pasos: extraer → llamar service → responder
// - Sin lógica de negocio
// - Maneja los 404 cuando el service retorna undefined
// - Siempre usa try/catch y pasa errores a next(err)

import { Request, Response, NextFunction } from 'express';
import * as service from '../services/services.service';
import { CreateServiceDto, UpdateServiceDto, ErrorResponse } from '../types';

export async function getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    // Paso 1 — extraer
    const page = parseInt(req.query['page'] as string, 10) || 1;
    const limit = parseInt(req.query['limit'] as string, 10) || 10;

    // Paso 2 — llamar service
    const result = await service.findAll({ page, limit });

    // Paso 3 — responder
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    // Paso 1 — extraer
    const id = parseInt(req.params['id'] as string, 10);

    // Paso 2 — llamar service
    const item = await service.findById(id);

    // Paso 3 — responder
    if (!item) {
      const response: ErrorResponse = {
        error: 'Not Found',
        message: `Service ${id} not found`,
      };
      res.status(404).json(response);
      return;
    }
    res.json({ data: item });
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    // Paso 1 — extraer
    const dto = req.body as CreateServiceDto;

    // Paso 2 — llamar service
    const item = await service.create(dto);

    // Paso 3 — responder
    res.status(201).json({ data: item });
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    // Paso 1 — extraer
    const id = parseInt(req.params['id'] as string, 10);
    const dto = req.body as UpdateServiceDto;

    // Paso 2 — llamar service
    const item = await service.update(id, dto);

    // Paso 3 — responder
    if (!item) {
      const response: ErrorResponse = {
        error: 'Not Found',
        message: `Service ${id} not found`,
      };
      res.status(404).json(response);
      return;
    }
    res.json({ data: item });
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    // Paso 1 — extraer
    const id = parseInt(req.params['id'] as string, 10);

    // Paso 2 — llamar service
    const deleted = await service.remove(id);

    // Paso 3 — responder
    if (!deleted) {
      const response: ErrorResponse = {
        error: 'Not Found',
        message: `Service ${id} not found`,
      };
      res.status(404).json(response);
      return;
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
