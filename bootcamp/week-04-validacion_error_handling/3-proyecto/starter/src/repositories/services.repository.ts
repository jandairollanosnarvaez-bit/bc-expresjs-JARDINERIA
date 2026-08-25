// ============================================
// REPOSITORY — Service (en memoria)
// ============================================
import { Service } from '../types';

export type CreateServiceRepoDto = Omit<Service, 'id' | 'createdAt'>;
export type UpdateServiceRepoDto = Partial<CreateServiceRepoDto>;

let services: Service[] = [
  { id: 1, name: 'Corte de césped', description: 'Corte y nivelado de césped en jardines residenciales', price: 45000, durationMinutes: 60, active: true, createdAt: new Date() },
  { id: 2, name: 'Poda de árboles', description: 'Poda de mantenimiento y formación de árboles de hasta 5m', price: 90000, durationMinutes: 120, active: true, createdAt: new Date() },
  { id: 3, name: 'Diseño de jardines', description: 'Diseño y planificación de espacios verdes a la medida', price: 250000, durationMinutes: 180, active: true, createdAt: new Date() },
  { id: 4, name: 'Control de plagas', description: 'Aplicación de tratamientos ecológicos contra plagas', price: 60000, durationMinutes: 45, active: false, createdAt: new Date() },
];
let nextId = 5;

export async function findAll(): Promise<Service[]> {
  return [...services];
}

export async function findById(id: number): Promise<Service | undefined> {
  return services.find((s) => s.id === id);
}

export async function create(dto: CreateServiceRepoDto): Promise<Service> {
  const service: Service = { id: nextId++, ...dto, createdAt: new Date() };
  services.push(service);
  return { ...service };
}

export async function update(id: number, dto: UpdateServiceRepoDto): Promise<Service | undefined> {
  const index = services.findIndex((s) => s.id === id);
  if (index === -1) return undefined;
  services[index] = { ...services[index]!, ...dto };
  return { ...services[index]! };
}

export async function remove(id: number): Promise<boolean> {
  const index = services.findIndex((s) => s.id === id);
  if (index === -1) return false;
  services.splice(index, 1);
  return true;
}
