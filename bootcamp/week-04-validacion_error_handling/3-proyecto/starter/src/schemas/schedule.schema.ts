// ============================================
// SCHEMAS — Recurso: Schedule (agendamiento)
// Relaciona Client + Worker + Service
// ============================================
import { z } from 'zod';

export const createScheduleSchema = z.object({
  clientId: z
    .number({ error: 'clientId es obligatorio' })
    .int()
    .positive('clientId debe ser un id válido'),
  workerId: z
    .number({ error: 'workerId es obligatorio' })
    .int()
    .positive('workerId debe ser un id válido'),
  serviceId: z
    .number({ error: 'serviceId es obligatorio' })
    .int()
    .positive('serviceId debe ser un id válido'),
  date: z
    .string({ error: 'date es obligatorio' })
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'date debe tener formato YYYY-MM-DD'),
  startTime: z
    .string({ error: 'startTime es obligatorio' })
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'startTime debe tener formato HH:mm'),
  status: z.enum(['scheduled', 'completed', 'cancelled']).default('scheduled'),
  notes: z.string().trim().optional(),
});

export const updateScheduleSchema = createScheduleSchema.partial();

export type CreateScheduleDto = z.infer<typeof createScheduleSchema>;
export type UpdateScheduleDto = z.infer<typeof updateScheduleSchema>;
