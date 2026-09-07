// src/services/clients.service.ts — Lógica de negocio del recurso Client

import * as repo from '../repositories/clients.repository';
import { AppError } from '../errors/AppError';
import { CreateClientDto, UpdateClientDto } from '../schemas/client.schema';

export async function listClients() {
  return repo.findAll();
}

export async function getClient(id: string) {
  const client = await repo.findById(id);
  if (!client) throw new AppError(404, 'Cliente no encontrado');
  return client;
}

export async function createClient(data: CreateClientDto) {
  return repo.create(data);
}

export async function updateClient(id: string, data: UpdateClientDto) {
  return repo.update(id, data);
}

export async function deleteClient(id: string) {
  return repo.remove(id);
}
