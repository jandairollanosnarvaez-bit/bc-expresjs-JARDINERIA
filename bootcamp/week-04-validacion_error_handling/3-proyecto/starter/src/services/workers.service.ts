// ============================================
// SERVICE — lógica de negocio: Worker
// ============================================
import { Worker, PaginatedResponse } from '../types';
import * as repo from '../repositories/workers.repository';
import { AppError } from '../errors/AppError';

interface FindAllOptions {
  page: number;
  limit: number;
}

export async function findAll(opts: FindAllOptions): Promise<PaginatedResponse<Worker>> {
  const { page, limit } = opts;
  const all = await repo.findAll();
  const start = (page - 1) * limit;
  const data = all.slice(start, start + limit);
  return { data, total: all.length, page, limit };
}

export async function findById(id: number): Promise<Worker> {
  const worker = await repo.findById(id);
  if (!worker) throw new AppError(404, `Worker ${id} not found`);
  return worker;
}

export async function create(dto: repo.CreateWorkerRepoDto): Promise<Worker> {
  return repo.create(dto);
}

export async function update(id: number, dto: repo.UpdateWorkerRepoDto): Promise<Worker> {
  const exists = await repo.findById(id);
  if (!exists) throw new AppError(404, `Worker ${id} not found`);
  const updated = await repo.update(id, dto);
  return updated!;
}

export async function remove(id: number): Promise<void> {
  const exists = await repo.findById(id);
  if (!exists) throw new AppError(404, `Worker ${id} not found`);
  await repo.remove(id);
}
