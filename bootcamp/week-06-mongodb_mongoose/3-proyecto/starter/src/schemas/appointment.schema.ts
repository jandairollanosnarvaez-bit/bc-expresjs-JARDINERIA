// ============================================
// SCHEMA ZOD: Appointment (entidad principal, con ref a GardenService)
// ============================================

import { z } from 'zod';

// ObjectId: 24 caracteres hexadecimales
const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const objectIdSchema = z.string().regex(objectIdRegex, 'ID invalido');

export const createAppointmentSchema = z.object({
  clientName: z.string().min(1, 'El nombre del cliente es requerido').max(150),
  clientPhone: z.string().min(1, 'El telefono del cliente es requerido').max(20),
  clientAddress: z.string().min(1, 'La direccion del cliente es requerida').max(250),
  workerName: z.string().min(1, 'El nombre del trabajador es requerido').max(150),
  scheduledDate: z.coerce.date({ message: 'La fecha programada es invalida' }),
  status: z.enum(['pendiente', 'confirmada', 'completada', 'cancelada']).default('pendiente'),
  notes: z.string().max(500).optional(),
  gardenService: z.string().regex(objectIdRegex, 'ID de servicio invalido'),
});

export const updateAppointmentSchema = createAppointmentSchema.partial();

export type CreateAppointmentDto = z.infer<typeof createAppointmentSchema>;
export type UpdateAppointmentDto = z.infer<typeof updateAppointmentSchema>;
