// ============================================
// SEED — Insertar datos de prueba
// Dominio: Empresa de jardineria
//
// Orden: 1) GardenService (secundaria)  2) Appointment (principal, con ref)
// ============================================

import 'dotenv/config';
import { connectDB, disconnectDB } from './lib/mongoose';
import { GardenService } from './models/gardenService.model';
import { Appointment } from './models/appointment.model';

async function seed(): Promise<void> {
  await connectDB();

  await Appointment.deleteMany({});
  await GardenService.deleteMany({});
  console.log('Collections cleared');

  // Paso A — Servicios de jardineria (entidad secundaria)
  const [cesped, poda, fumigacion, diseno, riego] = await GardenService.insertMany([
    {
      name: 'Corte de cesped',
      description: 'Corte y nivelacion de cesped residencial',
      category: 'cesped',
      price: 60000,
      durationMinutes: 60,
    },
    {
      name: 'Poda de arboles',
      description: 'Poda de formacion y sanitaria de arboles y arbustos',
      category: 'poda',
      price: 120000,
      durationMinutes: 120,
    },
    {
      name: 'Fumigacion de plagas',
      description: 'Control de plagas y enfermedades en jardines',
      category: 'fumigacion',
      price: 90000,
      durationMinutes: 45,
    },
    {
      name: 'Diseno de jardin',
      description: 'Diseno y paisajismo de jardines nuevos',
      category: 'diseno',
      price: 350000,
      durationMinutes: 240,
    },
    {
      name: 'Instalacion de riego',
      description: 'Instalacion de sistema de riego automatico',
      category: 'riego',
      price: 280000,
      durationMinutes: 180,
    },
  ]);
  console.log('GardenService entities inserted');

  // Paso B — Citas programadas (entidad principal), referenciando el servicio
  await Appointment.insertMany([
    {
      clientName: 'Ana Maria Rodriguez',
      clientPhone: '3001234567',
      clientAddress: 'Calle 10 # 15-20, Bogota',
      workerName: 'Carlos Perez',
      scheduledDate: new Date('2026-09-15T09:00:00'),
      status: 'confirmada',
      notes: 'Cliente prefiere horario de la manana',
      gardenService: cesped!._id,
    },
    {
      clientName: 'Jorge Ramirez',
      clientPhone: '3109876543',
      clientAddress: 'Carrera 45 # 100-30, Bogota',
      workerName: 'Luisa Gomez',
      scheduledDate: new Date('2026-09-16T14:00:00'),
      status: 'pendiente',
      gardenService: poda!._id,
    },
    {
      clientName: 'Maria Fernanda Diaz',
      clientPhone: '3157654321',
      clientAddress: 'Avenida 68 # 40-15, Bogota',
      workerName: 'Carlos Perez',
      scheduledDate: new Date('2026-09-17T10:30:00'),
      status: 'pendiente',
      notes: 'Presencia de hormigas en el cesped',
      gardenService: fumigacion!._id,
    },
    {
      clientName: 'Pedro Gonzalez',
      clientPhone: '3201122334',
      clientAddress: 'Calle 127 # 20-05, Bogota',
      workerName: 'Andres Torres',
      scheduledDate: new Date('2026-09-20T08:00:00'),
      status: 'confirmada',
      gardenService: diseno!._id,
    },
    {
      clientName: 'Laura Martinez',
      clientPhone: '3184455667',
      clientAddress: 'Transversal 9 # 60-12, Bogota',
      workerName: 'Luisa Gomez',
      scheduledDate: new Date('2026-08-28T11:00:00'),
      status: 'completada',
      gardenService: riego!._id,
    },
    {
      clientName: 'Ana Maria Rodriguez',
      clientPhone: '3001234567',
      clientAddress: 'Calle 10 # 15-20, Bogota',
      workerName: 'Andres Torres',
      scheduledDate: new Date('2026-09-05T09:00:00'),
      status: 'cancelada',
      notes: 'Cliente reprogramo por lluvia',
      gardenService: cesped!._id,
    },
  ]);
  console.log('Appointment entities inserted');

  console.log('Seed completed successfully');
  await disconnectDB();
}

seed().catch((err: unknown) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
