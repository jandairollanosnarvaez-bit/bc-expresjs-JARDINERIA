# 🌿 API REST — Empresa de Jardinería (Semana 03)

API REST para gestionar los **servicios de jardinería** que ofrece la empresa, construida con arquitectura en 4 capas (`routes → controllers → services → repositories`) en Express 5 + TypeScript.

## Dominio

**Empresa de jardinería** — recurso implementado: `services` (servicios ofrecidos: corte de césped, poda, diseño de jardines, control de plagas, etc.)

### Modelo `Service`

```ts
interface Service {
  id: number;
  name: string;             // Ej: "Corte de césped"
  description: string;      // Detalle del servicio
  price: number;             // Precio del servicio
  durationMinutes: number;   // Duración estimada en minutos
  active: boolean;           // Si el servicio está disponible actualmente
  createdAt: string;
}
```

## Endpoints

| Método | Ruta                    | Status | Descripción                          |
|--------|-------------------------|--------|---------------------------------------|
| GET    | `/api/v1/services`      | 200    | Listar con paginación `?page&limit`   |
| GET    | `/api/v1/services/:id`  | 200    | Obtener un servicio por ID            |
| POST   | `/api/v1/services`      | 201    | Crear un nuevo servicio               |
| PUT    | `/api/v1/services/:id`  | 200    | Actualizar un servicio existente      |
| DELETE | `/api/v1/services/:id`  | 204    | Eliminar un servicio                  |

## Ejemplos de uso

```bash
# Listar servicios (paginado)
curl "http://localhost:3000/api/v1/services?page=1&limit=5"

# Obtener uno
curl http://localhost:3000/api/v1/services/1

# Crear
curl -X POST http://localhost:3000/api/v1/services \
  -H "Content-Type: application/json" \
  -d '{"name":"Riego automático","description":"Instalación de sistema de riego","price":150000,"durationMinutes":90,"active":true}'

# Actualizar
curl -X PUT http://localhost:3000/api/v1/services/1 \
  -H "Content-Type: application/json" \
  -d '{"price":50000}'

# Eliminar
curl -X DELETE http://localhost:3000/api/v1/services/2
```

## Instalación y ejecución

```bash
npm install       # o pnpm install
cp .env.example .env
npm run dev        # servidor con recarga automática (tsx watch)
npm run build       # compila TypeScript a dist/
npm start           # ejecuta la versión compilada
```

## Arquitectura

- **repositories/services.repository.ts** — único punto de acceso al store en memoria. Métodos `async`, retorna copias defensivas.
- **services/services.service.ts** — lógica de negocio y paginación. Valida que `price` y `durationMinutes` sean mayores a 0. Sin dependencias de Express.
- **controllers/services.controller.ts** — capa HTTP delgada: extraer → llamar service → responder. Maneja 404 cuando el service retorna `undefined`.
- **routes/services.routes.ts** — mapeo de URL/método al controller correspondiente.
