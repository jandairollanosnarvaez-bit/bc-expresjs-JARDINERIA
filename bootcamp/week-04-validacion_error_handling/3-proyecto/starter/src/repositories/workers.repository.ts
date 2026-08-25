// ============================================
// REPOSITORY — Worker (en memoria)
// ============================================
import { Worker } from '../types';

export type CreateWorkerRepoDto = Omit<Worker, 'id' | 'createdAt'>;
export type UpdateWorkerRepoDto = Partial<CreateWorkerRepoDto>;

let workers: Worker[] = [
  { id: 1, name: 'Pedro Sánchez', specialty: 'Jardinería general', phone: '3151112233', active: true, createdAt: new Date() },
  { id: 2, name: 'Ana Martínez', specialty: 'Poda de árboles', phone: '3162223344', active: true, createdAt: new Date() },
  { id: 3, name: 'Jorge Ramírez', specialty: 'Diseño paisajístico', phone: '3173334455', active: false, createdAt: new Date() },
];
let nextId = 4;

export async function findAll(): Promise<Worker[]> {
  return [...workers];
}

export async function findById(id: number): Promise<Worker | undefined> {
  return workers.find((w) => w.id === id);
}

export async function create(dto: CreateWorkerRepoDto): Promise<Worker> {
  const worker: Worker = { id: nextId++, ...dto, createdAt: new Date() };
  workers.push(worker);
  return { ...worker };
}

export async function update(id: number, dto: UpdateWorkerRepoDto): Promise<Worker | undefined> {
  const index = workers.findIndex((w) => w.id === id);
  if (index === -1) return undefined;
  workers[index] = { ...workers[index]!, ...dto };
  return { ...workers[index]! };
}

export async function remove(id: number): Promise<boolean> {
  const index = workers.findIndex((w) => w.id === id);
  if (index === -1) return false;
  workers.splice(index, 1);
  return true;
}
