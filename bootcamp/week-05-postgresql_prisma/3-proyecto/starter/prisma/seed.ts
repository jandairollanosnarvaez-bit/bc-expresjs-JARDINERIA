// prisma/seed.ts — Datos iniciales del dominio (Empresa de Jardinería)
// Ejecutar con: pnpm dlx prisma db seed

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🌱 Iniciando seed...');

  // 1. Limpiar datos existentes (hijos antes que padres) para idempotencia
  await prisma.service.deleteMany();
  await prisma.client.deleteMany();

  // 2. Crear clientes (recurso secundario)
  const carlos = await prisma.client.create({
    data: {
      name: 'Carlos Ramírez',
      email: 'carlos.ramirez@example.com',
      phone: '+57 300 123 4567',
      address: 'Cra 15 #85-32, Bogotá',
    },
  });

  const laura = await prisma.client.create({
    data: {
      name: 'Laura Gómez',
      email: 'laura.gomez@example.com',
      phone: '+57 310 987 6543',
      address: 'Calle 127 #45-10, Bogotá',
    },
  });

  const hotelVerde = await prisma.client.create({
    data: {
      name: 'Hotel Jardín Verde',
      email: 'contacto@hoteljardinverde.com',
      phone: '+57 601 456 7890',
      address: 'Av. Suba #120-45, Bogotá',
    },
  });

  console.log(`✅ Clientes creados: ${carlos.name}, ${laura.name}, ${hotelVerde.name}`);

  // 3. Crear servicios (recurso principal) con FK a sus clientes
  const result = await prisma.service.createMany({
    data: [
      {
        code: 'SRV-001',
        name: 'Poda de césped y setos',
        description: 'Corte de césped y perfilado de setos del jardín frontal',
        type: 'PODA',
        status: 'COMPLETADO',
        price: 80000,
        durationMinutes: 90,
        scheduledDate: new Date('2026-08-20T09:00:00Z'),
        clientId: carlos.id,
      },
      {
        code: 'SRV-002',
        name: 'Instalación de riego automático',
        description: 'Sistema de riego por goteo para jardín de 40m²',
        type: 'RIEGO',
        status: 'EN_PROGRESO',
        price: 650000,
        durationMinutes: 240,
        scheduledDate: new Date('2026-09-10T08:00:00Z'),
        clientId: carlos.id,
      },
      {
        code: 'SRV-003',
        name: 'Diseño de jardín zen',
        description: 'Diseño paisajístico con piedras, bambú y plantas ornamentales',
        type: 'DISENO',
        status: 'PENDIENTE',
        price: 1200000,
        durationMinutes: 360,
        scheduledDate: new Date('2026-09-25T10:00:00Z'),
        clientId: laura.id,
      },
      {
        code: 'SRV-004',
        name: 'Mantenimiento mensual de zonas verdes',
        description: 'Mantenimiento integral: poda, abonado y control de plagas',
        type: 'MANTENIMIENTO',
        status: 'PENDIENTE',
        price: 950000,
        durationMinutes: 300,
        scheduledDate: new Date('2026-09-15T07:00:00Z'),
        clientId: hotelVerde.id,
      },
      {
        code: 'SRV-005',
        name: 'Fumigación contra plagas',
        description: 'Control fitosanitario preventivo en áreas verdes exteriores',
        type: 'FUMIGACION',
        status: 'PENDIENTE',
        price: 400000,
        durationMinutes: 120,
        scheduledDate: new Date('2026-09-18T14:00:00Z'),
        clientId: hotelVerde.id,
      },
      {
        code: 'SRV-006',
        name: 'Limpieza y desbroce de terreno',
        description: 'Limpieza general de maleza en lote sin construir',
        type: 'JARDINERIA_GENERAL',
        status: 'CANCELADO',
        price: 300000,
        durationMinutes: 180,
        scheduledDate: null,
        clientId: laura.id,
      },
    ],
  });

  console.log(`✅ ${result.count} servicios creados`);
}

main()
  .catch((err: unknown) => {
    console.error('❌ Error en seed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
