// ============================================
// SERVICE (capa de negocio): GardenService
// ============================================

import * as repo from '../repositories/gardenService.repository';
import type {
  CreateGardenServiceDto,
  UpdateGardenServiceDto,
} from '../schemas/gardenService.schema';

export async function getAll() {
  return repo.findAll();
}

export async function getById(id: string) {
  return repo.findById(id);
}

export async function createGardenService(dto: CreateGardenServiceDto) {
  return repo.create(dto);
}

export async function updateGardenService(id: string, dto: UpdateGardenServiceDto) {
  return repo.update(id, dto);
}

export async function deleteGardenService(id: string) {
  return repo.remove(id);
}
