import { IService, ServiceModel } from '../models/service.model';
import { CreateServiceDto, UpdateServiceDto } from '../schemas/service.schema';
import mongoose from 'mongoose';

export async function findAll(): Promise<IService[]> {
  return ServiceModel.find().sort({ createdAt: -1 });
}

export async function findById(id: string): Promise<IService | null> {
  if (!mongoose.isValidObjectId(id)) return null;
  return ServiceModel.findById(id);
}

export async function create(
  data: CreateServiceDto & { createdBy: string }
): Promise<IService> {
  return ServiceModel.create({ ...data, createdBy: new mongoose.Types.ObjectId(data.createdBy) });
}

export async function updateById(
  id: string,
  data: UpdateServiceDto
): Promise<IService | null> {
  if (!mongoose.isValidObjectId(id)) return null;
  return ServiceModel.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
}

export async function deleteById(id: string): Promise<boolean> {
  if (!mongoose.isValidObjectId(id)) return false;
  const deleted = await ServiceModel.findByIdAndDelete(id);
  return deleted !== null;
}
