// ============================================
// WRITER — Escribe el reporte en output/report.json
// ============================================

import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import type { Report } from './types.js';

// TODO: Implementar writeReport
// Debe:
// 1. Construir la ruta al directorio output/ usando join() e import.meta.dirname
// 2. Crear el directorio output/ con mkdir() si no existe (usar la opción { recursive: true })
// 3. Serializar el reporte con JSON.stringify(report, null, 2) para formato legible
// 4. Escribir el archivo output/report.json con writeFile
// 5. Loggear en consola la ruta donde se guardó el reporte
//
// Firma esperada:
// export async function writeReport(report: Report): Promise<void>
//
// Nota: mkdir con { recursive: true } no lanza error si el directorio ya existe

export async function writeReport(report: Report): Promise<void> {
  const outputDirectory = join(import.meta.dirname, '..', 'output');
  const reportPath = join(outputDirectory, 'report.json');

  try {
    await mkdir(outputDirectory, { recursive: true });

    const reportContent = JSON.stringify(report, null, 2);

    await writeFile(reportPath, reportContent, 'utf-8');

    console.log(`Reporte generado correctamente en: ${reportPath}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    throw new Error(`No fue posible generar el reporte: ${message}`);
  }
}