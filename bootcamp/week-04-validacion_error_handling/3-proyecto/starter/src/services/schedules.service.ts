// ============================================
// SERVICE — lógica de negocio: Schedule (agendamiento)
// Relaciona Client + Worker + Service — valida
// que las 3 referencias existan antes de agendar.
// ============================================
import { Schedule, PaginatedResponse } from '../types';
import * as repo from '../repositories/schedules.repository';
import * as clientsRepo from '../repositories/clients.repository';
import * as workersRepo from '../repositories/workers.repository';
import * as servicesRepo from '../repositories/services.repository';
import { AppError } from '../errors/AppError';

interface FindAllOptions {
  page: number;
  limit: number;
}

async function assertReferencesExist(
  clientId: number,
  workerId: number,
  serviceId: number
): Promise<void> {
  const [client, worker, service] = await Promise.all([
    clientsRepo.findById(clientId),
    workersRepo.findById(workerId),
    servicesRepo.findById(serviceId),
  ]);
  if (!client) throw new AppError(404, `Client ${clientId} not found`);
  if (!worker) throw new AppError(404, `Worker ${workerId} not found`);
  if (!worker.active) throw new AppError(409, `Worker ${workerId} no está activo`);
  if (!service) throw new AppError(404, `Service ${serviceId} not found`);
  if (!service.active) throw new AppError(409, `Service ${serviceId} no está activo`);
}

export async function findAll(opts: FindAllOptions): Promise<PaginatedResponse<Schedule>> {
  const { page, limit } = opts;
  const all = await repo.findAll();
  const start = (page - 1) * limit;
  const data = all.slice(start, start + limit);
  return { data, total: all.length, page, limit };
}

export async function findById(id: number): Promise<Schedule> {
  const schedule = await repo.findById(id);
  if (!schedule) throw new AppError(404, `Schedule ${id} not found`);
  return schedule;
}

export async function create(dto: repo.CreateScheduleRepoDto): Promise<Schedule> {
  await assertReferencesExist(dto.clientId, dto.workerId, dto.serviceId);

  // Regla de negocio: un mismo trabajador no puede tener dos citas
  // en la misma fecha y hora
  const all = await repo.findAll();
  const overlapping = all.some(
    (s) =>
      s.workerId === dto.workerId &&
      s.date === dto.date &&
      s.startTime === dto.startTime &&
      s.status !== 'cancelled'
  );
  if (overlapping) {
    throw new AppError(409, 'El trabajador ya tiene una cita agendada en ese horario');
  }

  return repo.create(dto);
}

export async function update(id: number, dto: repo.UpdateScheduleRepoDto): Promise<Schedule> {
  const exists = await repo.findById(id);
  if (!exists) throw new AppError(404, `Schedule ${id} not found`);

  const clientId = dto.clientId ?? exists.clientId;
  const workerId = dto.workerId ?? exists.workerId;
  const serviceId = dto.serviceId ?? exists.serviceId;
  if (dto.clientId || dto.workerId || dto.serviceId) {
    await assertReferencesExist(clientId, workerId, serviceId);
  }

  const updated = await repo.update(id, dto);
  return updated!;
}

export async function remove(id: number): Promise<void> {
  const exists = await repo.findById(id);
  if (!exists) throw new AppError(404, `Schedule ${id} not found`);
  await repo.remove(id);
}
