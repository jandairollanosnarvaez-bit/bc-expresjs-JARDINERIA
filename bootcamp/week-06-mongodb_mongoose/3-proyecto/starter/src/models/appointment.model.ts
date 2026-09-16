// ============================================
// MODELO: Appointment (entidad PRINCIPAL — con referencia a GardenService)
// Representa una cita/visita programada de un cliente para recibir
// un servicio de jardineria, asignada a un trabajador (jardinero)
// ============================================

import { Schema, model, Types } from 'mongoose';

export interface IAppointment {
  clientName: string;
  clientPhone: string;
  clientAddress: string;
  workerName: string;
  scheduledDate: Date;
  status: 'pendiente' | 'confirmada' | 'completada' | 'cancelada';
  notes?: string;
  // Campo de referencia a la entidad secundaria (GardenService)
  gardenService: Types.ObjectId;
}

const appointmentSchema = new Schema<IAppointment>(
  {
    clientName: {
      type: String,
      required: [true, 'El nombre del cliente es requerido'],
      trim: true,
      maxlength: 150,
    },
    clientPhone: {
      type: String,
      required: [true, 'El telefono del cliente es requerido'],
      trim: true,
      maxlength: 20,
    },
    clientAddress: {
      type: String,
      required: [true, 'La direccion del cliente es requerida'],
      trim: true,
      maxlength: 250,
    },
    workerName: {
      type: String,
      required: [true, 'El nombre del trabajador asignado es requerido'],
      trim: true,
      maxlength: 150,
    },
    scheduledDate: {
      type: Date,
      required: [true, 'La fecha programada es requerida'],
    },
    status: {
      type: String,
      enum: ['pendiente', 'confirmada', 'completada', 'cancelada'],
      default: 'pendiente',
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    gardenService: {
      type: Schema.Types.ObjectId,
      ref: 'GardenService',
      required: [true, 'El servicio de jardineria es requerido'],
    },
  },
  { timestamps: true },
);

appointmentSchema.index({ clientName: 1 });
appointmentSchema.index({ scheduledDate: 1 });

export const Appointment = model<IAppointment>('Appointment', appointmentSchema);
