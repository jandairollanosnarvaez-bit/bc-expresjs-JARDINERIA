export interface Service {
  id: number;
  name: string;        // "Corte de césped", "Poda de árboles", "Riego"
  price: number;        // precio del servicio
  durationMinutes: number; // duración estimada
  category: string;     // "mantenimiento", "diseño", "poda"
}

export type CreateServiceDto = Omit<Service, 'id'>;
export type UpdateServiceDto = Partial<CreateServiceDto>;