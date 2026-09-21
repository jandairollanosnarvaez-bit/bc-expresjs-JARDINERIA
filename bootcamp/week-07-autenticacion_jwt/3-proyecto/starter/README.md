# 🚀 Semana 7 — API de Empresa de Jardinería con Autenticación JWT

## 🌱 Dominio

**Empresa de Jardinería**

El recurso principal implementado es **Servicio de Jardinería**. La API permite registrar usuarios y, una vez autenticados, administrar los servicios ofrecidos por la empresa.

### Servicio

Cada servicio contiene:

- `name`: nombre del servicio.
- `description`: descripción del servicio.
- `price`: precio del servicio.
- `duration`: duración estimada en minutos.
- `available`: indica si el servicio está disponible.
- `createdBy`: usuario autenticado que creó el servicio.

## 🔐 Autenticación

La API implementa:

- Registro con contraseña protegida mediante `bcrypt`.
- Login con access token y refresh token.
- Tokens almacenados en cookies `HttpOnly`.
- Refresh token almacenado en la base de datos únicamente como hash.
- Rotación del refresh token.
- Logout e invalidación del refresh token.
- Rutas protegidas mediante `authMiddleware`.

## 📌 Endpoints

### Autenticación

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/api/v1/auth/register` | Registrar usuario |
| POST | `/api/v1/auth/login` | Iniciar sesión |
| GET | `/api/v1/auth/me` | Consultar usuario autenticado |
| POST | `/api/v1/auth/refresh` | Renovar tokens |
| POST | `/api/v1/auth/logout` | Cerrar sesión |

### Servicios

Todas las rutas de servicios requieren autenticación.

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/v1/services` | Listar servicios |
| GET | `/api/v1/services/:id` | Obtener un servicio |
| POST | `/api/v1/services` | Crear servicio |
| PATCH | `/api/v1/services/:id` | Actualizar servicio |
| DELETE | `/api/v1/services/:id` | Eliminar servicio |

### Ejemplo para crear un servicio

```json
{
  "name": "Poda de Jardines",
  "description": "Poda y mantenimiento de plantas ornamentales",
  "price": 80000,
  "duration": 120,
  "available": true
}
```

## 🛠️ Instalación

```bash
pnpm install
cp .env.example .env
docker compose up -d
pnpm build
pnpm dev
```

## 🧪 Pruebas

Se recomienda probar el flujo en Thunder Client o Postman:

1. Registrar usuario.
2. Iniciar sesión y comprobar las cookies HttpOnly.
3. Crear un servicio.
4. Listar servicios.
5. Consultar un servicio por ID.
6. Actualizar un servicio.
7. Eliminar un servicio.
8. Intentar consultar servicios sin autenticación y comprobar `401`.
9. Renovar tokens con `/refresh`.
10. Cerrar sesión y comprobar que el refresh token anterior ya no es válido.
