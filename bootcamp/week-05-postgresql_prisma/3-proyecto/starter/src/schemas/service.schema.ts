// src/schemas/service.schema.ts — Validación Zod para Service (recurso principal)

import { z } from 'zod';

export const createServiceSchema = z.object({
  code: z
    .string()
    .min(1)
    .max(30)
    .regex(/^[A-Z0-9-]+$/, 'El código debe usar mayúsculas, números y guiones'),
  name: z.string().min(1).max(150),
  description: z.string().max(500).optional(),
  type: z.enum(['PODA', 'RIEGO', 'DISENO', 'MANTENIMIENTO', 'FUMIGACION', 'JARDINERIA_GENERAL']),
  status: z.enum(['PENDIENTE', 'EN_PROGRESO', 'COMPLETADO', 'CANCELADO']).default('PENDIENTE'),
  price: z.number().positive(),
  durationMinutes: z.number().int().positive(),
  scheduledDate: z.coerce.date().optional(),
  clientId: z.string().uuid().optional(),
});

export const updateServiceSchema = createServiceSchema.partial();

export type CreateServiceDto = z.infer<typeof createServiceSchema>;
export type UpdateServiceDto = z.infer<typeof updateServiceSchema>;
