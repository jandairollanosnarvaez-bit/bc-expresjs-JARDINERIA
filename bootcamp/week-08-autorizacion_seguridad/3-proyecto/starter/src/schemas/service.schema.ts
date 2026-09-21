import { z } from 'zod';

const safeText = (max: number, label: string) =>
  z.string().trim().min(1).max(max).regex(/^[^<>]*$/, `${label} must not contain HTML characters`);

export const createServiceSchema = z.object({
  body: z.object({
    name: safeText(200, 'Name'),
    description: safeText(1000, 'Description').optional(),
    price: z.number().nonnegative('Price must be zero or greater'),
    duration: z.number().int().positive('Duration must be greater than zero'),
    available: z.boolean().default(true),
  }).strict(),
});

export const updateServiceSchema = z.object({
  body: z.object({
    name: safeText(200, 'Name').optional(),
    description: safeText(1000, 'Description').optional(),
    price: z.number().nonnegative('Price must be zero or greater').optional(),
    duration: z.number().int().positive('Duration must be greater than zero').optional(),
    available: z.boolean().optional(),
  }).strict().refine((body) => Object.keys(body).length > 0, {
    message: 'At least one field is required',
  }),
});

export type CreateServiceDto = z.infer<typeof createServiceSchema>['body'];
export type UpdateServiceDto = z.infer<typeof updateServiceSchema>['body'];
