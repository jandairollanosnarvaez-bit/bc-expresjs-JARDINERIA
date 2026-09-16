// ============================================
// REPOSITORY: Appointment (entidad principal, con populate)
// ============================================

import { MongoServerError } from 'mongodb';
import mongoose from 'mongoose';
import { Appointment } from '../models/appointment.model';
import { GardenService } from '../models/gardenService.model';
import { AppError } from '../errors/AppError';
import type {
  CreateAppointmentDto,
  UpdateAppointmentDto,
} from '../schemas/appointment.schema';

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
}

export async function findAll(
  page: number,
  limit: number,
  search?: string,
): Promise<PaginatedResult<unknown>> {
  const skip = (page - 1) * limit;
  const filter = search ? { clientName: { $regex: search, $options: 'i' } } : {};

  const [data, total] = await Promise.all([
    Appointment.find(filter)
      .populate('gardenService')
      .sort({ scheduledDate: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Appointment.countDocuments(filter),
  ]);

  return { data, total, page, totalPages: Math.ceil(total / limit) };
}

export async function findById(id: string): Promise<unknown> {
  try {
    const item = await Appointment.findById(id).populate('gardenService').lean();
    if (!item) throw new AppError(404, 'Cita no encontrada');
    return item;
  } catch (err) {
    if (err instanceof AppError) throw err;
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, 'ID invalido');
    }
    throw err;
  }
}

async function assertGardenServiceExists(gardenServiceId: string): Promise<void> {
  try {
    const exists = await GardenService.exists({ _id: gardenServiceId });
    if (!exists) throw new AppError(400, 'El servicio de jardineria indicado no existe');
  } catch (err) {
    if (err instanceof AppError) throw err;
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, 'ID de servicio de jardineria invalido');
    }
    throw err;
  }
}

export async function create(dto: CreateAppointmentDto): Promise<unknown> {
  await assertGardenServiceExists(dto.gardenService);
  try {
    const item = await Appointment.create(dto);
    return (await item.populate('gardenService')).toJSON();
  } catch (err) {
    if (err instanceof MongoServerError && err.code === 11000) {
      throw new AppError(409, 'Ya existe una cita con esos datos');
    }
    throw err;
  }
}

export async function update(id: string, dto: UpdateAppointmentDto): Promise<unknown> {
  if (dto.gardenService) {
    await assertGardenServiceExists(dto.gardenService);
  }
  try {
    const item = await Appointment.findByIdAndUpdate(id, dto, {
      new: true,
      runValidators: true,
    })
      .populate('gardenService')
      .lean();
    if (!item) throw new AppError(404, 'Cita no encontrada');
    return item;
  } catch (err) {
    if (err instanceof AppError) throw err;
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, 'ID invalido');
    }
    if (err instanceof MongoServerError && err.code === 11000) {
      throw new AppError(409, 'Ya existe una cita con esos datos');
    }
    throw err;
  }
}

export async function remove(id: string): Promise<void> {
  try {
    const item = await Appointment.findByIdAndDelete(id).lean();
    if (!item) throw new AppError(404, 'Cita no encontrada');
  } catch (err) {
    if (err instanceof AppError) throw err;
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, 'ID invalido');
    }
    throw err;
  }
}
