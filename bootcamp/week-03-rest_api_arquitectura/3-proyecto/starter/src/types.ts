// ============================================
// TYPES — Dominio: Empresa de Jardinería
// Recurso: Service (servicio de jardinería)
// ============================================

export interface Service {
  id: number;
  name: string;          // Ej: "Corte de césped", "Poda de árboles"
  description: string;   // Detalle del servicio
  price: number;         // Precio en la moneda local
  durationMinutes: number; // Duración estimada del servicio
  active: boolean;       // Si el servicio está disponible actualmente
  createdAt: string;
}

// DTO para crear — sin campos auto-generados
export type CreateServiceDto = Omit<Service, 'id' | 'createdAt'>;

// DTO para actualizar — todos los campos opcionales
export type UpdateServiceDto = Partial<CreateServiceDto>;

// Contratos de respuesta (genéricos, no cambiar nombres)
export interface SingleResponse<T> {
  data: T;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface ErrorResponse {
  error: string;
  message: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
}
