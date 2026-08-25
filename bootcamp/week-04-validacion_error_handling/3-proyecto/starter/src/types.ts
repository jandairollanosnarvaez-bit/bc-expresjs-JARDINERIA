// ============================================
// TYPES — Dominio: Empresa de Jardinería
// Recursos: Client, Worker, Service, Schedule
// ============================================

export interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  createdAt: Date;
}

export interface Worker {
  id: number;
  name: string;
  specialty: string; // Ej: "Jardinería general", "Poda", "Diseño paisajístico"
  phone: string;
  active: boolean;
  createdAt: Date;
}

export interface Service {
  id: number;
  name: string;             // Ej: "Corte de césped", "Poda de árboles"
  description: string;
  price: number;
  durationMinutes: number;
  active: boolean;
  createdAt: Date;
}

export type ScheduleStatus = 'scheduled' | 'completed' | 'cancelled';

export interface Schedule {
  id: number;
  clientId: number;
  workerId: number;
  serviceId: number;
  date: string;       // ISO date, ej: "2026-09-01"
  startTime: string;  // ej: "09:00"
  status: ScheduleStatus;
  notes?: string;
  createdAt: Date;
}

// ============================================
// Tipos de respuesta genéricos
// ============================================
export interface SingleResponse<T> {
  data: T;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface ValidationErrorResponse {
  error: string;
  message: string;
  issues: Array<{ field: string; message: string }>;
}

export interface ErrorResponse {
  error: string;
  message: string;
  stack?: string;
}
