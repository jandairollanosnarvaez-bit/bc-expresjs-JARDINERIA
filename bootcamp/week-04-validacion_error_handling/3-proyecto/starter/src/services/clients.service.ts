// ============================================
// SERVICE — lógica de negocio: Client
// ============================================
import { Client, PaginatedResponse } from '../types';
import * as repo from '../repositories/clients.repository';
import { AppError } from '../errors/AppError';

interface FindAllOptions {
  page: number;
  limit: number;
}

export async function findAll(opts: FindAllOptions): Promise<PaginatedResponse<Client>> {
  const { page, limit } = opts;
  const all = await repo.findAll();
  const start = (page - 1) * limit;
  const data = all.slice(start, start + limit);
  return { data, total: all.length, page, limit };
}

export async function findById(id: number): Promise<Client> {
  const client = await repo.findById(id);
  if (!client) throw new AppError(404, `Client ${id} not found`);
  return client;
}

export async function create(dto: repo.CreateClientRepoDto): Promise<Client> {
  const all = await repo.findAll();
  const duplicated = all.some((c) => c.email.toLowerCase() === dto.email.toLowerCase());
  if (duplicated) {
    throw new AppError(409, `Ya existe un cliente con el email "${dto.email}"`);
  }
  return repo.create(dto);
}

export async function update(id: number, dto: repo.UpdateClientRepoDto): Promise<Client> {
  const exists = await repo.findById(id);
  if (!exists) throw new AppError(404, `Client ${id} not found`);
  const updated = await repo.update(id, dto);
  return updated!;
}

export async function remove(id: number): Promise<void> {
  const exists = await repo.findById(id);
  if (!exists) throw new AppError(404, `Client ${id} not found`);
  await repo.remove(id);
}
