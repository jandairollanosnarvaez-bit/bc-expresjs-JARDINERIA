// src/services/services.service.ts — Lógica de negocio del recurso Service

import * as repo from '../repositories/services.repository';
import { AppError } from '../errors/AppError';
import { CreateServiceDto, UpdateServiceDto } from '../schemas/service.schema';

export async function listServices(page: number, limit: number) {
  return repo.findAll(page, limit);
}

export async function getService(id: string) {
  const service = await repo.findById(id);
  if (!service) throw new AppError(404, 'Servicio no encontrado');
  return service;
}

export async function createService(data: CreateServiceDto) {
  return repo.create(data);
}

export async function updateService(id: string, data: UpdateServiceDto) {
  return repo.update(id, data);
}

export async function deleteService(id: string) {
  return repo.remove(id);
}
