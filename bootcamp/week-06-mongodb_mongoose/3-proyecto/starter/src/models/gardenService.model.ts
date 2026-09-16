// ============================================
// MODELO: GardenService (entidad SECUNDARIA — sin referencias)
// Catalogo de servicios que ofrece la empresa de jardineria
// (ej. corte de cesped, poda de arboles, fumigacion, diseno de jardin)
// ============================================

import { Schema, model } from 'mongoose';

export interface IGardenService {
  name: string;
  description?: string;
  category: 'cesped' | 'poda' | 'fumigacion' | 'diseno' | 'riego' | 'otro';
  price: number;
  durationMinutes: number;
  active: boolean;
}

const gardenServiceSchema = new Schema<IGardenService>(
  {
    name: {
      type: String,
      required: [true, 'El nombre del servicio es requerido'],
      trim: true,
      maxlength: 100,
      unique: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    category: {
      type: String,
      enum: ['cesped', 'poda', 'fumigacion', 'diseno', 'riego', 'otro'],
      required: [true, 'La categoria es requerida'],
      default: 'otro',
    },
    price: {
      type: Number,
      required: [true, 'El precio es requerido'],
      min: [0, 'El precio no puede ser negativo'],
    },
    durationMinutes: {
      type: Number,
      required: [true, 'La duracion estimada (en minutos) es requerida'],
      min: [15, 'La duracion minima es de 15 minutos'],
    },
    active: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

// El nombre del Model ('GardenService', PascalCase) determina la coleccion: 'gardenservices'
export const GardenService = model<IGardenService>('GardenService', gardenServiceSchema);
