import type { Service, CreateServiceDto, UpdateServiceDto } from './types.js';

const services: Service[] = [];
let nextId = 1;

export function getAll(): Service[] {
  return services;
}

export function getById(id: number): Service | undefined {
  return services.find((s) => s.id === id);
}

export function create(data: CreateServiceDto): Service {
  const newService: Service = { id: nextId++, ...data };
  services.push(newService);
  return newService;
}

export function update(id: number, data: UpdateServiceDto): Service | undefined {
  const service = services.find((s) => s.id === id);
  if (!service) return undefined;
  Object.assign(service, data);
  return service;
}

export function remove(id: number): boolean {
  const index = services.findIndex((s) => s.id === id);
  if (index === -1) return false;
  services.splice(index, 1);
  return true;
}