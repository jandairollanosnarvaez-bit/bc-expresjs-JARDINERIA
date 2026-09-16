// ============================================
// SERVICE (capa de negocio): Appointment
// ============================================

import * as repo from '../repositories/appointment.repository';
import type {
  CreateAppointmentDto,
  UpdateAppointmentDto,
} from '../schemas/appointment.schema';

export async function getAll(page: number, limit: number, search?: string) {
  return repo.findAll(page, limit, search);
}

export async function getById(id: string) {
  return repo.findById(id);
}

export async function createAppointment(dto: CreateAppointmentDto) {
  return repo.create(dto);
}

export async function updateAppointment(id: string, dto: UpdateAppointmentDto) {
  return repo.update(id, dto);
}

export async function deleteAppointment(id: string) {
  return repo.remove(id);
}
