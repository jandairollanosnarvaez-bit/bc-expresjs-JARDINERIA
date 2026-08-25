// ============================================
// REPOSITORY — Client (en memoria)
// ============================================
import { Client } from '../types';

export type CreateClientRepoDto = Omit<Client, 'id' | 'createdAt'>;
export type UpdateClientRepoDto = Partial<CreateClientRepoDto>;

let clients: Client[] = [
  { id: 1, name: 'María Torres', email: 'maria.torres@example.com', phone: '3001234567', address: 'Cra 45 #12-30, Bogotá', createdAt: new Date() },
  { id: 2, name: 'Carlos Ruiz', email: 'carlos.ruiz@example.com', phone: '3109876543', address: 'Calle 80 #22-15, Bogotá', createdAt: new Date() },
  { id: 3, name: 'Laura Gómez', email: 'laura.gomez@example.com', phone: '3201122334', address: 'Av. Suba #140-20, Bogotá', createdAt: new Date() },
];
let nextId = 4;

export async function findAll(): Promise<Client[]> {
  return [...clients];
}

export async function findById(id: number): Promise<Client | undefined> {
  return clients.find((c) => c.id === id);
}

export async function create(dto: CreateClientRepoDto): Promise<Client> {
  const client: Client = { id: nextId++, ...dto, createdAt: new Date() };
  clients.push(client);
  return { ...client };
}

export async function update(id: number, dto: UpdateClientRepoDto): Promise<Client | undefined> {
  const index = clients.findIndex((c) => c.id === id);
  if (index === -1) return undefined;
  clients[index] = { ...clients[index]!, ...dto };
  return { ...clients[index]! };
}

export async function remove(id: number): Promise<boolean> {
  const index = clients.findIndex((c) => c.id === id);
  if (index === -1) return false;
  clients.splice(index, 1);
  return true;
}
