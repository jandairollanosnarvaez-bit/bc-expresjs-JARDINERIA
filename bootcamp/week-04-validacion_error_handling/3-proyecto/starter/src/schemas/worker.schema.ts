// ============================================
// SCHEMAS — Recurso: Worker
// ============================================
import { z } from 'zod';

export const createWorkerSchema = z.object({
  name: z.string({ error: 'name es obligatorio' }).min(1, 'name no puede estar vacío').max(100).trim(),
  specialty: z
    .string({ error: 'specialty es obligatorio' })
    .min(1, 'specialty no puede estar vacío')
    .trim(),
  phone: z
    .string({ error: 'phone es obligatorio' })
    .regex(/^\+?\d{7,15}$/, 'phone debe tener entre 7 y 15 dígitos'),
  active: z.boolean().default(true),
});

export const updateWorkerSchema = createWorkerSchema.partial();

export type CreateWorkerDto = z.infer<typeof createWorkerSchema>;
export type UpdateWorkerDto = z.infer<typeof updateWorkerSchema>;
