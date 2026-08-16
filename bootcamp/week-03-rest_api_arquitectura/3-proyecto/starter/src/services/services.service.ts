// ============================================
// SERVICE — Lógica de negocio
// Dominio: Empresa de Jardinería — Recurso: Service
// ============================================
// Reglas de esta capa:
// - CERO imports de Express
// - Llama al repository para acceder a datos
// - Contiene la paginación y validaciones de dominio
// - Retorna undefined cuando no encuentra; el controller maneja el 404

import {
  CreateServiceDto,
  UpdateServiceDto,
  Service,
  PaginatedResponse,
  PaginationParams,
} from '../types';
import * as repo from '../repositories/services.repository';

export async function findAll(params: PaginationParams): Promise<PaginatedResponse<Service>> {
  const { page, limit } = params;
  const all = await repo.findAll();
  const start = (page - 1) * limit;
  const data = all.slice(start, start + limit);
  return { data, total: all.length, page, limit };
}

export async function findById(id: number): Promise<Service | undefined> {
  return repo.findById(id);
}

export async function create(dto: CreateServiceDto): Promise<Service> {
  // Validación de negocio: precio y duración deben ser positivos
  if (dto.price <= 0) {
    throw new Error('El precio del servicio debe ser mayor a 0');
  }
  if (dto.durationMinutes <= 0) {
    throw new Error('La duración del servicio debe ser mayor a 0');
  }
  return repo.create(dto);
}

export async function update(id: number, dto: UpdateServiceDto): Promise<Service | undefined> {
  const exists = await repo.findById(id);
  if (!exists) return undefined;

  if (dto.price !== undefined && dto.price <= 0) {
    throw new Error('El precio del servicio debe ser mayor a 0');
  }
  if (dto.durationMinutes !== undefined && dto.durationMinutes <= 0) {
    throw new Error('La duración del servicio debe ser mayor a 0');
  }

  return repo.update(id, dto);
}

export async function remove(id: number): Promise<boolean> {
  const exists = await repo.findById(id);
  if (!exists) return false;
  return repo.remove(id);
}
