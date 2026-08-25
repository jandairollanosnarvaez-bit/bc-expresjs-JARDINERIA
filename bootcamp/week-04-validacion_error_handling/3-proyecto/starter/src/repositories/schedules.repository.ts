// ============================================
// REPOSITORY — Schedule (en memoria)
// ============================================
import { Schedule } from '../types';

export type CreateScheduleRepoDto = Omit<Schedule, 'id' | 'createdAt'>;
export type UpdateScheduleRepoDto = Partial<CreateScheduleRepoDto>;

let schedules: Schedule[] = [
  { id: 1, clientId: 1, workerId: 1, serviceId: 1, date: '2026-09-01', startTime: '09:00', status: 'scheduled', createdAt: new Date() },
  { id: 2, clientId: 2, workerId: 2, serviceId: 2, date: '2026-09-02', startTime: '14:00', status: 'scheduled', createdAt: new Date() },
];
let nextId = 3;

export async function findAll(): Promise<Schedule[]> {
  return [...schedules];
}

export async function findById(id: number): Promise<Schedule | undefined> {
  return schedules.find((s) => s.id === id);
}

export async function create(dto: CreateScheduleRepoDto): Promise<Schedule> {
  const schedule: Schedule = { id: nextId++, ...dto, createdAt: new Date() };
  schedules.push(schedule);
  return { ...schedule };
}

export async function update(id: number, dto: UpdateScheduleRepoDto): Promise<Schedule | undefined> {
  const index = schedules.findIndex((s) => s.id === id);
  if (index === -1) return undefined;
  schedules[index] = { ...schedules[index]!, ...dto };
  return { ...schedules[index]! };
}

export async function remove(id: number): Promise<boolean> {
  const index = schedules.findIndex((s) => s.id === id);
  if (index === -1) return false;
  schedules.splice(index, 1);
  return true;
}
