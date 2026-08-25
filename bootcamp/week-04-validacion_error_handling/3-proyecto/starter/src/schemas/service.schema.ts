// ============================================
// SCHEMAS — Recurso: Service
// ============================================
import { z } from 'zod';

export const createServiceSchema = z.object({
  name: z.string({ error: 'name es obligatorio' }).min(1, 'name no puede estar vacío').max(100).trim(),
  description: z
    .string({ error: 'description es obligatorio' })
    .min(1, 'description no puede estar vacío')
    .trim(),
  price: z.number({ error: 'price es obligatorio' }).positive('El precio debe ser mayor a 0'),
  durationMinutes: z
    .number({ error: 'durationMinutes es obligatorio' })
    .int('durationMinutes debe ser un número entero')
    .positive('La duración debe ser mayor a 0'),
  active: z.boolean().default(true),
});

export const updateServiceSchema = createServiceSchema.partial();

export type CreateServiceDto = z.infer<typeof createServiceSchema>;
export type UpdateServiceDto = z.infer<typeof updateServiceSchema>;
