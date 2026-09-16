// ============================================
// SCHEMA ZOD: GardenService (entidad secundaria)
// ============================================

import { z } from 'zod';

export const createGardenServiceSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(100),
  description: z.string().max(500).optional(),
  category: z.enum(['cesped', 'poda', 'fumigacion', 'diseno', 'riego', 'otro']).default('otro'),
  price: z.number().min(0, 'El precio no puede ser negativo'),
  durationMinutes: z.number().min(15, 'La duracion minima es de 15 minutos'),
  active: z.boolean().default(true),
});

export const updateGardenServiceSchema = createGardenServiceSchema.partial();

export type CreateGardenServiceDto = z.infer<typeof createGardenServiceSchema>;
export type UpdateGardenServiceDto = z.infer<typeof updateGardenServiceSchema>;
