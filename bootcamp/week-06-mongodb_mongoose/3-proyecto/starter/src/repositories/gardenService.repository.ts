// ============================================
// REPOSITORY: GardenService (entidad secundaria)
// ============================================

import { MongoServerError } from 'mongodb';
import mongoose from 'mongoose';
import { GardenService } from '../models/gardenService.model';
import { AppError } from '../errors/AppError';
import type {
  CreateGardenServiceDto,
  UpdateGardenServiceDto,
} from '../schemas/gardenService.schema';

export async function findAll(): Promise<unknown[]> {
  return GardenService.find().sort({ name: 1 }).lean();
}

export async function findById(id: string): Promise<unknown> {
  try {
    const item = await GardenService.findById(id).lean();
    if (!item) throw new AppError(404, 'Servicio de jardineria no encontrado');
    return item;
  } catch (err) {
    if (err instanceof AppError) throw err;
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, 'ID invalido');
    }
    throw err;
  }
}

export async function create(dto: CreateGardenServiceDto): Promise<unknown> {
  try {
    const item = await GardenService.create(dto);
    return item.toJSON();
  } catch (err) {
    if (err instanceof MongoServerError && err.code === 11000) {
      throw new AppError(409, 'Ya existe un servicio de jardineria con ese nombre');
    }
    throw err;
  }
}

export async function update(id: string, dto: UpdateGardenServiceDto): Promise<unknown> {
  try {
    const item = await GardenService.findByIdAndUpdate(id, dto, {
      new: true,
      runValidators: true,
    }).lean();
    if (!item) throw new AppError(404, 'Servicio de jardineria no encontrado');
    return item;
  } catch (err) {
    if (err instanceof AppError) throw err;
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, 'ID invalido');
    }
    if (err instanceof MongoServerError && err.code === 11000) {
      throw new AppError(409, 'Ya existe un servicio de jardineria con ese nombre');
    }
    throw err;
  }
}

export async function remove(id: string): Promise<void> {
  try {
    const item = await GardenService.findByIdAndDelete(id).lean();
    if (!item) throw new AppError(404, 'Servicio de jardineria no encontrado');
  } catch (err) {
    if (err instanceof AppError) throw err;
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, 'ID invalido');
    }
    throw err;
  }
}
