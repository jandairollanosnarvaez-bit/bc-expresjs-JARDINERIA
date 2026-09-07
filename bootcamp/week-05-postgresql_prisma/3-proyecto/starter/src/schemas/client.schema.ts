// src/schemas/client.schema.ts — Validación Zod para Client (recurso secundario)

import { z } from 'zod';

export const createClientSchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email(),
  phone: z.string().max(30).optional(),
  address: z.string().max(200).optional(),
});

export const updateClientSchema = createClientSchema.partial();

export type CreateClientDto = z.infer<typeof createClientSchema>;
export type UpdateClientDto = z.infer<typeof updateClientSchema>;
