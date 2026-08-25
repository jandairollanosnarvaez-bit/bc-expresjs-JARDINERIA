// ============================================
// UTIL — formatea issues de Zod para las respuestas 400
// ============================================
import { z } from 'zod';

export function formatIssues(error: z.ZodError): Array<{ field: string; message: string }> {
  return error.issues.map((issue) => ({
    field: issue.path.join('.') || 'id',
    message: issue.message,
  }));
}

export const idSchema = z.coerce.number().int().positive({
  message: 'El id debe ser un número entero positivo',
});
