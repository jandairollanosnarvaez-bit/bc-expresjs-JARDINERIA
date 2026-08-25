// ============================================
// SCHEMAS — Recurso: Client
// ============================================
import { z } from 'zod';

export const createClientSchema = z.object({
  name: z.string({ error: 'name es obligatorio' }).min(1, 'name no puede estar vacío').max(100).trim(),
  email: z.string({ error: 'email es obligatorio' }).email('email no es válido').trim(),
  phone: z
    .string({ error: 'phone es obligatorio' })
    .regex(/^\+?\d{7,15}$/, 'phone debe tener entre 7 y 15 dígitos'),
  address: z.string({ error: 'address es obligatorio' }).min(1, 'address no puede estar vacío').trim(),
});

export const updateClientSchema = createClientSchema.partial();

export type CreateClientDto = z.infer<typeof createClientSchema>;
export type UpdateClientDto = z.infer<typeof updateClientSchema>;
