// ============================================
// REPOSITORY — Capa de acceso a datos
// Dominio: Empresa de Jardinería — Recurso: Service
// ============================================
// Reglas de esta capa:
// - Único punto de acceso al store (array en memoria)
// - Todos los métodos son async Promise<T>
// - Retorna copias defensivas (no la referencia interna)
// - Si no encuentra un elemento, retorna undefined

import { Service, CreateServiceDto, UpdateServiceDto } from '../types';

const store: Service[] = [
  {
    id: 1,
    name: 'Corte de césped',
    description: 'Corte y nivelado de césped en jardines residenciales',
    price: 45000,
    durationMinutes: 60,
    active: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    name: 'Poda de árboles',
    description: 'Poda de mantenimiento y formación de árboles de hasta 5m',
    price: 90000,
    durationMinutes: 120,
    active: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    name: 'Diseño de jardines',
    description: 'Diseño y planificación de espacios verdes a la medida',
    price: 250000,
    durationMinutes: 180,
    active: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 4,
    name: 'Control de plagas',
    description: 'Aplicación de tratamientos ecológicos contra plagas',
    price: 60000,
    durationMinutes: 45,
    active: false,
    createdAt: new Date().toISOString(),
  },
];
let nextId = 5;

export async function findAll(): Promise<Service[]> {
  return [...store];
}

export async function findById(id: number): Promise<Service | undefined> {
  return store.find((service) => service.id === id);
}

export async function create(dto: CreateServiceDto): Promise<Service> {
  const service: Service = {
    id: nextId++,
    ...dto,
    createdAt: new Date().toISOString(),
  };
  store.push(service);
  return { ...service };
}

export async function update(id: number, dto: UpdateServiceDto): Promise<Service | undefined> {
  const index = store.findIndex((service) => service.id === id);
  if (index === -1) return undefined;
  store[index] = { ...store[index]!, ...dto };
  return { ...store[index]! };
}

export async function remove(id: number): Promise<boolean> {
  const index = store.findIndex((service) => service.id === id);
  if (index === -1) return false;
  store.splice(index, 1);
  return true;
}
