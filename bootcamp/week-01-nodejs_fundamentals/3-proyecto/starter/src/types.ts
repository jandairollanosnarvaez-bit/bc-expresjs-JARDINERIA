// ============================================
// TIPOS — Adapta estas interfaces a tu dominio
// ============================================
// Renombra 'Item' al recurso de tu dominio asignado.
// Ejemplo: Book, Medicine, Member, Dish, Room...


// TODO: Renombrar 'Item' al recurso de tu dominio asignado
export interface Service {
  id: string;
  name: string;
  serviceType: string;
  price: number;
  duration: number;
  available: boolean;
}


// TODO: Agregar campos específicos de tu dominio
// Ejemplo para Biblioteca:
// export interface Book {
//   id: string;
//   title: string;
//   author: string;
//   genre: string;
//   year: number;
//   available: boolean;
// }

export interface Client {
  id: string;
  name: string;
  phone: string;
  address: string;
  email: string;
}

export interface Worker {
  id: string;
  name: string;
  specialty: string;
  experience: number;
  available: boolean;
}

export interface Schedule {
  id: string;
  clientId: string;
  workerId: string;
  serviceId: string;
  date: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
}


// Resumen que el procesador debe calcular
export interface ServiceSummary {
  total: number;
  active: number;
  inactive: number;
  averagePrice: number;
  mostExpensive: Service;
  cheapest: Service;
  categories: string[];
}


// Reporte final que se escribirá en output/report.json
export interface Report {
  generatedAt: string;
  appliedFilter: string | null;
  summary: ServiceSummary;
  items: Service[];
}