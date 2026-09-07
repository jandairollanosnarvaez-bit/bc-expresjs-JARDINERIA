// src/repositories/clients.repository.ts — Acceso a datos con Prisma (recurso secundario)

import { prisma } from '../lib/prisma';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { AppError } from '../errors/AppError';
import { CreateClientDto, UpdateClientDto } from '../schemas/client.schema';

export async function findAll() {
  return prisma.client.findMany({
    orderBy: { name: 'asc' },
    include: { services: true },
  });
}

export async function findById(id: string) {
  return prisma.client.findUnique({
    where: { id },
    include: { services: true },
  });
}

export async function create(data: CreateClientDto) {
  try {
    return await prisma.client.create({ data });
  } catch (err) {
    if (err instanceof PrismaClientKnownRequestError && err.code === 'P2002') {
      throw new AppError(409, 'Ya existe un cliente con ese email');
    }
    throw err;
  }
}

export async function update(id: string, data: UpdateClientDto) {
  try {
    return await prisma.client.update({ where: { id }, data });
  } catch (err) {
    if (err instanceof PrismaClientKnownRequestError && err.code === 'P2025') {
      throw new AppError(404, 'Cliente no encontrado');
    }
    if (err instanceof PrismaClientKnownRequestError && err.code === 'P2002') {
      throw new AppError(409, 'Ya existe un cliente con ese email');
    }
    throw err;
  }
}

export async function remove(id: string) {
  try {
    // onDelete: SetNull en Service → al borrar un cliente, sus servicios quedan sin dueño
    await prisma.client.delete({ where: { id } });
  } catch (err) {
    if (err instanceof PrismaClientKnownRequestError && err.code === 'P2025') {
      throw new AppError(404, 'Cliente no encontrado');
    }
    throw err;
  }
}
