// ============================================
// SERVICE — lógica de negocio: Service
// ============================================
import { Service, PaginatedResponse } from '../types';
import * as repo from '../repositories/services.repository';
import { AppError } from '../errors/AppError';

interface FindAllOptions {
  page: number;
  limit: number;
}

export async function findAll(opts: FindAllOptions): Promise<PaginatedResponse<Service>> {
  const { page, limit } = opts;
  const all = await repo.findAll();
  const start = (page - 1) * limit;
  const data = all.slice(start, start + limit);
  return { data, total: all.length, page, limit };
}

export async function findById(id: number): Promise<Service> {
  const service = await repo.findById(id);
  if (!service) throw new AppError(404, `Service ${id} not found`);
  return service;
}

export async function create(dto: repo.CreateServiceRepoDto): Promise<Service> {
  const all = await repo.findAll();
  const duplicated = all.some(
    (s) => s.name.toLowerCase() === dto.name.toLowerCase() && s.active
  );
  if (duplicated) {
    throw new AppError(409, `Ya existe un servicio activo llamado "${dto.name}"`);
  }
  return repo.create(dto);
}

export async function update(id: number, dto: repo.UpdateServiceRepoDto): Promise<Service> {
  const exists = await repo.findById(id);
  if (!exists) throw new AppError(404, `Service ${id} not found`);
  const updated = await repo.update(id, dto);
  return updated!;
}

export async function remove(id: number): Promise<void> {
  const exists = await repo.findById(id);
  if (!exists) throw new AppError(404, `Service ${id} not found`);
  await repo.remove(id);
}
