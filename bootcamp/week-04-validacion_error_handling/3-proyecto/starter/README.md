# Proyecto Semana 04 — Validación, Errores y Logging

## 📋 Dominio: Empresa de Jardinería

Este proyecto extiende la arquitectura en capas de la semana 03 con **4 recursos**
relacionados entre sí, todos con validación Zod, manejo de errores con `AppError`
y logging con Winston + Morgan.

| Recurso | Descripción | Campos principales |
|---|---|---|
| `Client` | Clientes de la empresa | `name`, `email`, `phone`, `address` |
| `Worker` | Trabajadores / jardineros | `name`, `specialty`, `phone`, `active` |
| `Service` | Catálogo de servicios ofrecidos | `name`, `description`, `price`, `durationMinutes`, `active` |
| `Schedule` | Agendamiento — relaciona Client + Worker + Service | `clientId`, `workerId`, `serviceId`, `date`, `startTime`, `status` |

## ✅ Qué incluye esta entrega

- Validación de `POST` / `PUT` con Zod para los 4 recursos (`src/schemas/*.schema.ts`), respuestas `400` con `issues[]`
- Validación del parámetro `:id` con `z.coerce.number().int().positive()` (`src/utils/zodIssues.ts`)
- Clase `AppError` (`src/errors/AppError.ts`) para errores operacionales (404, 409)
- Middleware `notFound` (404 para rutas inexistentes) y `errorHandler` global (4 parámetros) que distingue `ZodError`, `AppError` y errores genéricos
- Logger de Winston (`src/config/logger.ts`) con nivel `http` en desarrollo y `warn` en producción, formato coloreado en dev / JSON en prod, y archivo `logs/error.log` solo en producción
- Morgan integrado como middleware, redirigiendo su salida al logger de Winston
- Arquitectura en 4 capas: `routes → controllers → services → repositories`
- Reglas de negocio:
  - `Client`: no se permite repetir `email`
  - `Service`: no se permite repetir `name` entre servicios activos
  - `Schedule`: valida que `clientId`, `workerId` y `serviceId` existan; que el `worker` y el `service` estén activos; y evita doble agendamiento del mismo trabajador en la misma fecha/hora (`409 Conflict`)

## 📊 Endpoints

| Recurso | Método | Ruta |
|---|---|---|
| Clientes | `GET` | `/api/v1/clients` |
| | `GET` | `/api/v1/clients/:id` |
| | `POST` | `/api/v1/clients` |
| | `PUT` | `/api/v1/clients/:id` |
| | `DELETE` | `/api/v1/clients/:id` |
| Trabajadores | `GET` \| `POST` \| `PUT` \| `DELETE` | `/api/v1/workers[/:id]` |
| Servicios | `GET` \| `POST` \| `PUT` \| `DELETE` | `/api/v1/services[/:id]` |
| Agendamientos | `GET` \| `POST` \| `PUT` \| `DELETE` | `/api/v1/schedules[/:id]` |

Todos los listados soportan paginación vía query params `?page` y `?limit`.

## 🚀 Cómo ejecutar

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Servidor disponible en `http://localhost:3000`, health check en `/health`.

## 🧪 Pruebas rápidas

```bash
# Ruta inexistente → 404 JSON
curl http://localhost:3000/api/v1/inexistente

# Cliente con body inválido → 400 con issues
curl -X POST http://localhost:3000/api/v1/clients \
  -H "Content-Type: application/json" \
  -d '{"name":"","email":"no-es-email"}'

# Recurso no encontrado → 404 AppError
curl http://localhost:3000/api/v1/services/9999

# :id no numérico → 400
curl http://localhost:3000/api/v1/workers/abc

# Agendar cita válida → 201
curl -X POST http://localhost:3000/api/v1/schedules \
  -H "Content-Type: application/json" \
  -d '{"clientId":1,"workerId":1,"serviceId":1,"date":"2026-09-10","startTime":"10:00"}'

# Agendar con worker inexistente → 404
curl -X POST http://localhost:3000/api/v1/schedules \
  -H "Content-Type: application/json" \
  -d '{"clientId":1,"workerId":999,"serviceId":1,"date":"2026-09-10","startTime":"10:00"}'
```
