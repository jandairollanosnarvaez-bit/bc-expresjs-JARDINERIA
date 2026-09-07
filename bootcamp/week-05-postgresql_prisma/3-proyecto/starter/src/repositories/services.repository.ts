// src/repositories/services.repository.ts — Acceso a datos con Prisma (recurso principal)

import { prisma } from '../lib/prisma';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { AppError } from '../errors/AppError';
import { CreateServiceDto, UpdateServiceDto } from '../schemas/service.schema';

export async function findAll(page: number, limit: number) {
  const [services, total] = await Promise.all([
    prisma.service.findMany({
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: { client: true },
    }),
    prisma.service.count(),
  ]);
  return { data: services, total, page, limit };
}

export async function findById(id: string) {
  return prisma.service.findUnique({
    where: { id },
    include: { client: true },
  });
}

export async function create(data: CreateServiceDto) {
  try {
    return await prisma.service.create({ data });
  } catch (err) {
    if (err instanceof PrismaClientKnownRequestError && err.code === 'P2002') {
      throw new AppError(409, 'Ya existe un servicio con ese código');
    }
    throw err;
  }
}

export async function update(id: string, data: UpdateServiceDto) {
  try {
    return await prisma.service.update({ where: { id }, data });
  } catch (err) {
    if (err instanceof PrismaClientKnownRequestError && err.code === 'P2025') {
      throw new AppError(404, 'Servicio no encontrado');
    }
    if (err instanceof PrismaClientKnownRequestError && err.code === 'P2002') {
      throw new AppError(409, 'Ya existe un servicio con ese código');
    }
    throw err;
  }
}

export async function remove(id: string) {
  try {
    await prisma.service.delete({ where: { id } });
  } catch (err) {
    if (err instanceof PrismaClientKnownRequestError && err.code === 'P2025') {
      throw new AppError(404, 'Servicio no encontrado');
    }
    throw err;
  }
}
