import * as serviceRepository from '../repositories/service.repository';
import { IService } from '../models/service.model';
import { CreateServiceDto, UpdateServiceDto } from '../schemas/service.schema';
import { AppError } from '../errors/AppError';

export async function getAll(): Promise<IService[]> {
  return serviceRepository.findAll();
}

export async function getById(id: string): Promise<IService> {
  const service = await serviceRepository.findById(id);
  if (!service) throw new AppError(404, 'Servicio no encontrado');
  return service;
}

export async function create(dto: CreateServiceDto, userId: string): Promise<IService> {
  return serviceRepository.create({ ...dto, createdBy: userId });
}

export async function update(id: string, dto: UpdateServiceDto): Promise<IService> {
  const existing = await getById(id);
  const updated = await serviceRepository.updateById(existing._id.toString(), dto);
  if (!updated) throw new AppError(404, 'Servicio no encontrado');
  return updated;
}

export async function remove(id: string): Promise<void> {
  const deleted = await serviceRepository.deleteById(id);
  if (!deleted) throw new AppError(404, 'Servicio no encontrado');
}
