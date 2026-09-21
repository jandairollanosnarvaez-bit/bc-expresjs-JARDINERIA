import { Service, IService } from '../models/service.model.js';
import type { CreateServiceDto, UpdateServiceDto } from '../schemas/service.schema.js';
import { AppError } from '../errors/AppError.js';

export async function findAll(): Promise<IService[]> {
  return Service.find({ available: true }).sort({ createdAt: -1 });
}

export async function findById(id: string): Promise<IService | null> {
  return Service.findById(id);
}

export async function create(data: CreateServiceDto, userId: string): Promise<IService> {
  return Service.create({ ...data, createdBy: userId });
}

export async function update(
  id: string,
  data: UpdateServiceDto,
  requesterId: string,
  requesterRole: string
): Promise<IService | null> {
  const service = await Service.findById(id);
  if (!service) return null;

  if (requesterRole !== 'admin' && service.createdBy !== requesterId) {
    throw new AppError(403, 'You can only update your own services');
  }

  return Service.findByIdAndUpdate(id, data, { new: true, runValidators: true });
}

export async function remove(id: string): Promise<IService | null> {
  return Service.findByIdAndDelete(id);
}
