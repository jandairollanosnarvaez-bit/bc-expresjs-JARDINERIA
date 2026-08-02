// ============================================
// READER — Lee el archivo de datos JSON
// ============================================

import { readFile } from 'fs/promises';
import { join } from 'path';
import type { Service } from './types.js';

// TODO: Implementar la función readItems
// Debe:
// 1. Construir la ruta al archivo data/items.json usando join() e import.meta.dirname
// 2. Leer el archivo con readFile (de 'fs/promises') usando 'utf-8'
// 3. Parsear el JSON y retornar el array de Item[]
// 4. Si ocurre un error, lanzar un Error descriptivo con el mensaje original
//
// Firma esperada:
// export async function readItems(): Promise<Service[]>
//
// Ejemplo de estructura:
// export async function readItems(): Promise<Service[]> {
//   const filePath = join(import.meta.dirname, '..', 'data', 'services.json');
//   try {
//     const raw = await readFile(filePath, 'utf-8');
//     return JSON.parse(raw) as Service[];
//   } catch (err) {
//     // Lanza un error descriptivo — el main() lo atrapará con try/catch
//     throw new Error(`...`);
//   }
// }

export async function readItems(): Promise<Service[]> {
  const filePath = join(import.meta.dirname, '..', 'data', 'services.json');

  try {
    const raw = await readFile(filePath, 'utf-8');

    return JSON.parse(raw) as Service[];
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    throw new Error(`No fue posible leer el archivo services.json: ${message}`);
  }
}