# API — Empresa de Jardinería (Semana 05)

API REST para la gestión de servicios de una empresa de jardinería, migrada de
almacenamiento en memoria a **PostgreSQL** con **Prisma ORM**.

## 📋 Descripción del dominio

El dominio completo del bootcamp cubre `clients`, `services`, `workers` y
`schedules`. En esta semana se modelan las dos primeras entidades con una
relación 1:N; `workers` y `schedules` se incorporarán en semanas posteriores
(relaciones N:M — un trabajador cubre varios turnos, un turno puede requerir
varios trabajadores).

| Entidad | Rol |
|---------|-----|
| **Client** (recurso secundario) | Persona u organización que solicita servicios de jardinería |
| **Service** (recurso principal) | Servicio de jardinería solicitado (poda, riego, diseño, etc.) |

Un `Client` puede tener muchos `Service` asociados; un `Service` pertenece
opcionalmente a un `Client` (queda huérfano si el cliente se elimina, gracias
a `onDelete: SetNull`).

## 🗺️ Diagrama de entidades

```
┌────────────────────────┐        1        N ┌──────────────────────────────┐
│          Client         │───────────────────│           Service            │
├──────────────────────────┤                  ├───────────────────────────────┤
│ id            Uuid  PK   │                  │ id               Uuid   PK    │
│ name          String     │                  │ code             String @unique│
│ email         String  U  │                  │ name             String       │
│ phone         String?    │                  │ description      String?      │
│ address       String?    │                  │ type             ServiceType  │
│ createdAt     DateTime   │                  │ status           ServiceStatus│
│ updatedAt     DateTime   │                  │ price            Float        │
└──────────────────────────┘                  │ durationMinutes  Int          │
                                               │ scheduledDate    DateTime?    │
                                               │ clientId         Uuid?  FK    │
                                               │ createdAt        DateTime     │
                                               │ updatedAt        DateTime     │
                                               └───────────────────────────────┘
```

`ServiceType`: `PODA | RIEGO | DISENO | MANTENIMIENTO | FUMIGACION | JARDINERIA_GENERAL`
`ServiceStatus`: `PENDIENTE | EN_PROGRESO | COMPLETADO | CANCELADO`

## 🛠️ Iniciar el proyecto

> **Importante:** ejecuta todos los comandos desde esta carpeta:
>
> `3-proyecto/starter`

La base de datos de Docker se publica en el puerto `5433` porque el puerto
`5432` puede estar ocupado por otra instalación local de PostgreSQL. Esa
configuración ya está reflejada en `.env` y `docker-compose.yml`.

### Primera ejecución

#### PowerShell (Windows)

```powershell
# 1. Entrar en la carpeta del proyecto
cd "C:\Users\Jan\bc-expresjs-JARDINERIA\bootcamp\week-05-postgresql_prisma\3-proyecto\starter"

# 2. Instalar dependencias
pnpm install

# 3. Levantar PostgreSQL en Docker
docker compose up -d

# 4. Crear y aplicar las tablas de Prisma
pnpm prisma migrate dev --name init

# 5. Cargar los datos de ejemplo
pnpm prisma db seed

# 6. Iniciar la API en modo desarrollo
pnpm dev
```

#### macOS/Linux

```bash
cd 3-proyecto/starter
pnpm install
docker compose up -d
pnpm prisma migrate dev --name init
pnpm prisma db seed
pnpm dev
```

Deja `pnpm dev` ejecutándose en una terminal. La API estará disponible en
`http://localhost:3000`.

### Ejecuciones posteriores

Cuando ya instalaste dependencias y aplicaste la migración, solo necesitas:

```powershell
docker compose up -d
pnpm dev
```

El seed es opcional. Si lo ejecutas, borra los datos actuales y vuelve a crear
los clientes y servicios de ejemplo:

```powershell
pnpm prisma db seed
```

### Probar la API

En Windows usa `curl.exe` para ejecutar el cliente curl del sistema:

```powershell
curl.exe http://localhost:3000/health
curl.exe http://localhost:3000/api/v1/clients
curl.exe http://localhost:3000/api/v1/services
curl.exe "http://localhost:3000/api/v1/services?page=1&limit=10"
```

Las respuestas correctas deben tener estado `200 OK`. El seed crea 3 clientes
y 6 servicios.

### Detener los servicios

Para detener la API, presiona `Ctrl+C` en la terminal donde corre `pnpm dev`.
Para detener PostgreSQL sin borrar los datos:

```powershell
docker compose stop
```

Para volver a iniciarlo:

```powershell
docker compose start
```

### Reiniciar la base de datos desde cero

Este comando elimina el volumen de PostgreSQL y todos los datos locales. Úsalo
solo si necesitas una instalación limpia:

```powershell
docker compose down -v
docker compose up -d
pnpm prisma migrate dev --name init
pnpm prisma db seed
```

### Errores frecuentes

| Error | Solución |
|-------|----------|
| `No package.json found` | Ejecuta el comando dentro de `3-proyecto/starter`. |
| `P1000: Authentication failed` | Comprueba que `.env` use `127.0.0.1:5433` y que `docker compose up -d` esté activo. |
| `ECONNREFUSED` | Levanta PostgreSQL con `docker compose up -d`. |
| `500 Internal Server Error` al consultar la API | Revisa la conexión a PostgreSQL y ejecuta la migración antes de iniciar la API. |

## 📡 Endpoints

### Services (recurso principal)

| Método | Ruta | Descripción | Status |
|--------|------|-------------|--------|
| GET | `/api/v1/services?page=1&limit=10` | Listado paginado (incluye `client`) | 200 |
| GET | `/api/v1/services/:id` | Detalle con `client` incluido | 200 / 404 |
| POST | `/api/v1/services` | Crear servicio | 201 / 400 / 409 |
| PUT | `/api/v1/services/:id` | Actualizar servicio | 200 / 400 / 404 |
| DELETE | `/api/v1/services/:id` | Eliminar servicio | 204 / 404 |

**Ejemplo — crear servicio**

```bash
curl -X POST http://localhost:3000/api/v1/services \
  -H "Content-Type: application/json" \
  -d '{
    "code": "SRV-007",
    "name": "Poda de árboles ornamentales",
    "type": "PODA",
    "price": 250000,
    "durationMinutes": 150,
    "clientId": "<uuid-de-un-cliente>"
  }'
```

Respuesta `201`:

```json
{
  "id": "b6a1...",
  "code": "SRV-007",
  "name": "Poda de árboles ornamentales",
  "type": "PODA",
  "status": "PENDIENTE",
  "price": 250000,
  "durationMinutes": 150,
  "clientId": "3fd2...",
  "createdAt": "2026-09-07T20:00:00.000Z",
  "updatedAt": "2026-09-07T20:00:00.000Z"
}
```

Respuesta `409` (código duplicado — error Prisma `P2002`):

```json
{ "status": "error", "message": "Ya existe un servicio con ese código" }
```

### Clients (recurso secundario)

| Método | Ruta | Descripción | Status |
|--------|------|-------------|--------|
| GET | `/api/v1/clients` | Listado (incluye sus `services`) | 200 |
| GET | `/api/v1/clients/:id` | Detalle con `services` incluidos | 200 / 404 |
| POST | `/api/v1/clients` | Crear cliente | 201 / 400 / 409 |
| PUT | `/api/v1/clients/:id` | Actualizar cliente | 200 / 400 / 404 |
| DELETE | `/api/v1/clients/:id` | Eliminar cliente | 204 / 404 |

## ⚠️ Manejo de errores Prisma

| Código Prisma | Situación | Respuesta API |
|----------------|-----------|----------------|
| `P2025` | Registro no encontrado en `update`/`delete` | `404` vía `AppError` |
| `P2002` | Violación de restricción única (`code` en Service, `email` en Client) | `409` vía `AppError` |

Todos los errores pasan por el middleware global `errorHandler`.

## 📌 Log de seed (ejemplo de ejecución)

```
🌱 Iniciando seed...
✅ Clientes creados: Carlos Ramírez, Laura Gómez, Hotel Jardín Verde
✅ 6 servicios creados
```
