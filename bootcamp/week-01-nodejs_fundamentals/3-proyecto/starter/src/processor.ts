// ============================================
// PROCESSOR — Filtra y calcula estadísticas
// ============================================

import type { Service, ServiceSummary } from './types.js';

// TODO: Implementar filterByCategory
// Debe:
// 1. Si categoryFilter es null, retornar todos los items
// 2. Si categoryFilter está definido, retornar solo los items de esa categoría
//    (comparación case-insensitive con .toLowerCase())
// 3. Si no hay items en esa categoría, lanzar un Error que liste las categorías disponibles
//
// Firma esperada:
// export function filterByCategory(items: Service[], categoryFilter: string | null): Service[]

export function filterByCategory(
  items: Service[],
  categoryFilter: string | null
): Service[] {
  if (!categoryFilter) {
    return items;
  }

  const filteredServices = items.filter(
    (service) =>
      service.serviceType.toLowerCase() === categoryFilter.toLowerCase()
  );

  if (filteredServices.length === 0) {
    const availableCategories = Array.from(
      new Set(items.map((service) => service.serviceType))
    );

    throw new Error(
      `No existen servicios para el tipo "${categoryFilter}". Tipos disponibles: ${availableCategories.join(', ')}`
    );
  }

  return filteredServices;
}


// TODO: Implementar calculateSummary
// Debe calcular y retornar un objeto ItemSummary con:
// - total: longitud del array
// - active: items con active === true
// - inactive: items con active === false
// - averagePrice: precio promedio redondeado a 2 decimales
// - mostExpensive: item con el mayor precio
// - cheapest: item con el menor precio
// - categories: array de categorías únicas (sin repetición)
//
// Pistas:
// - Usa .reduce() para sumar precios
// - Usa .filter() para separar activos e inactivos
// - Usa new Set() + Array.from() para categorías únicas
// - Usa Math.max/min o sort para el más caro/barato
//
// Firma esperada:
// export function calculateSummary(items: Service[]): ServiceSummary

export function calculateSummary(
  items: Service[]
): ServiceSummary {
  if (items.length === 0) {
    throw new Error('No hay servicios para procesar.');
  }

  const total = items.length;

  const active = items.filter((service) => service.available).length;

  const inactive = total - active;

  const totalPrice = items.reduce(
    (sum, service) => sum + service.price,
    0
  );

  const averagePrice = Number((totalPrice / total).toFixed(2));

  const mostExpensive = items.reduce((current, service) =>
    service.price > current.price ? service : current
  );

  const cheapest = items.reduce((current, service) =>
    service.price < current.price ? service : current
  );

  const categories = Array.from(
    new Set(items.map((service) => service.serviceType))
  );

  return {
    total,
    active,
    inactive,
    averagePrice,
    mostExpensive,
    cheapest,
    categories,
  };
}