# Proyecto Semana 06 — API REST con MongoDB + Mongoose

## Dominio: Empresa de Jardinería

API REST construida con **Express 5**, **TypeScript** y **Mongoose 9** sobre **MongoDB 7**, para gestionar el catálogo de servicios y las citas (visitas) de una empresa de jardinería.

---

## Entidades

### 1. `GardenService` (entidad secundaria — sin referencias)

Catálogo de servicios que ofrece la empresa (corte de césped, poda, fumigación, diseño de jardín, riego, etc.)

| Campo             | Tipo    | Descripción                                             |
|--------------------|---------|----------------------------------------------------------|
| `name`             | String  | Nombre del servicio (único)                              |
| `description`      | String  | Descripción del servicio (opcional)                      |
| `category`         | String  | `cesped` \| `poda` \| `fumigacion` \| `diseno` \| `riego` \| `otro` |
| `price`            | Number  | Precio del servicio                                       |
| `durationMinutes`  | Number  | Duración estimada en minutos                              |
| `active`           | Boolean | Si el servicio está activo (default `true`)                |

### 2. `Appointment` (entidad principal — referencia a `GardenService`)

Cita/visita programada de un cliente para recibir un servicio, asignada a un trabajador.

| Campo            | Tipo     | Descripción                                              |
|-------------------|----------|-------------------------------------------------------------|
| `clientName`      | String   | Nombre del cliente                                           |
| `clientPhone`     | String   | Teléfono del cliente                                          |
| `clientAddress`   | String   | Dirección donde se prestará el servicio                       |
| `workerName`      | String   | Nombre del jardinero/trabajador asignado                       |
| `scheduledDate`   | Date     | Fecha y hora programada                                         |
| `status`          | String   | `pendiente` \| `confirmada` \| `completada` \| `cancelada`     |
| `notes`           | String   | Notas adicionales (opcional)                                    |
| `gardenService`   | ObjectId | Referencia (`ref`) al servicio de jardinería (`GardenService`)  |

---

## Endpoints

### `GardenService` — `/api/v1/garden-services`

| Método | Ruta                       | Descripción              |
|--------|-----------------------------|---------------------------|
| GET    | `/api/v1/garden-services`     | Listar todos los servicios |
| GET    | `/api/v1/garden-services/:id` | Obtener un servicio por ID |
| POST   | `/api/v1/garden-services`     | Crear un servicio           |
| PUT    | `/api/v1/garden-services/:id` | Actualizar un servicio      |
| DELETE | `/api/v1/garden-services/:id` | Eliminar un servicio        |

### `Appointment` — `/api/v1/appointments`

| Método | Ruta                        | Descripción                                    |
|--------|------------------------------|--------------------------------------------------|
| GET    | `/api/v1/appointments`         | Listar citas (paginado + `populate(gardenService)`) |
| GET    | `/api/v1/appointments/:id`     | Obtener una cita por ID (con `populate`)          |
| POST   | `/api/v1/appointments`         | Crear una cita (valida que el servicio exista)     |
| PUT    | `/api/v1/appointments/:id`     | Actualizar una cita                                |
| DELETE | `/api/v1/appointments/:id`     | Eliminar una cita                                  |

#### Paginación y búsqueda

```
GET /api/v1/appointments?page=1&limit=10&search=Ana
```

Respuesta:
```json
{
  "data": [ ... ],
  "total": 6,
  "page": 1,
  "totalPages": 1
}
```

---

## Manejo de errores

| Código | Causa                                                          |
|--------|------------------------------------------------------------------|
| 400    | ID con formato inválido (`CastError`) o body inválido (Zod)        |
| 400    | `gardenService` referenciado no existe en la base de datos          |
| 404    | Recurso no encontrado                                              |
| 409    | Nombre de servicio duplicado (índice único, código Mongo `11000`)  |
| 500    | Error interno no controlado                                        |

---

## Stack Técnico

```
Node.js 22   |   Express 5.1.0   |   TypeScript 5.8.3
Mongoose 9.4.1   |   MongoDB 7 (Docker)   |   Zod 4.3.6
```

---

## Cómo ejecutar

1. Levantar MongoDB con Docker:
   ```bash
   docker compose up -d
   ```

2. Copiar variables de entorno:
   ```bash
   cp .env.example .env
   ```

3. Instalar dependencias:
   ```bash
   pnpm install
   ```

4. Insertar datos de prueba:
   ```bash
   pnpm seed
   ```

5. Levantar el servidor en modo desarrollo:
   ```bash
   pnpm dev
   ```

6. Probar el endpoint de salud:
   ```
   GET http://localhost:3000/health
   ```

---

## Estructura del proyecto

```
src/
├── lib/mongoose.ts                    # connectDB / disconnectDB
├── models/
│   ├── gardenService.model.ts         # Entidad secundaria
│   └── appointment.model.ts           # Entidad principal (ref a GardenService)
├── schemas/
│   ├── gardenService.schema.ts        # Validación Zod
│   └── appointment.schema.ts          # Validación Zod (incluye ObjectId)
├── repositories/
│   ├── gardenService.repository.ts    # CRUD + manejo de errores Mongo
│   └── appointment.repository.ts      # CRUD + populate + validación de ref
├── services/
│   ├── gardenService.service.ts
│   └── appointment.service.ts
├── controllers/
│   ├── gardenService.controller.ts
│   └── appointment.controller.ts
├── routes/
│   ├── gardenService.routes.ts
│   └── appointment.routes.ts
├── errors/AppError.ts
├── middlewares/
│   ├── errorHandler.ts
│   └── notFound.ts
├── app.ts
├── server.ts
└── seed.ts
```

---

## Pruebas manuales sugeridas (Thunder Client / Postman)

1. `GET /api/v1/appointments` → verificar que cada cita trae el objeto `gardenService` poblado (no solo el ID).
2. `POST /api/v1/appointments` con éxito → 201.
3. `POST /api/v1/appointments` con un `gardenService` que no existe → 400.
4. `POST /api/v1/garden-services` con un `name` que ya existe → 409.
5. `GET /api/v1/appointments/:id` con un ID mal formado (no 24 chars hex) → 400.
6. `GET /api/v1/appointments/:id` con un ID válido pero inexistente → 404.

Guarda las capturas de estas pruebas como evidencia del entregable.
