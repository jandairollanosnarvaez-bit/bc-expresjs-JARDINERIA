# 🚀 Semana 8 — API Segura de Empresa de Jardinería con RBAC

## 🌱 Dominio

**Empresa de Jardinería**

El recurso principal es **Servicio de Jardinería**. La API permite consultar el catálogo de servicios y, mediante autenticación JWT y roles, crear, actualizar y eliminar servicios de forma controlada.

Cada servicio contiene:

- `name`: nombre del servicio.
- `description`: descripción del servicio.
- `price`: precio en pesos colombianos.
- `duration`: duración estimada en minutos.
- `available`: indica si el servicio está disponible.
- `createdBy`: ID del usuario que creó el servicio.

## 🔐 Roles y permisos

| Acción | Usuario | Admin |
|---|---:|---:|
| Consultar servicios | ✅ Público | ✅ |
| Consultar servicio por ID | ✅ Público | ✅ |
| Crear servicio | ✅ | ✅ |
| Actualizar servicio propio | ✅ | ✅ |
| Actualizar servicio de otro usuario | ❌ | ✅ |
| Eliminar servicio | ❌ | ✅ |

El acceso a las rutas protegidas se controla mediante `authMiddleware` y `requireRole('admin')` cuando corresponde.

## 🛡️ Capas de seguridad

La API implementa las siguientes medidas:

- **Helmet** para agregar headers HTTP de seguridad.
- **CORS con whitelist**, permitiendo únicamente orígenes configurados.
- **Rate limiting global** para controlar el número de solicitudes.
- **Rate limiting de autenticación** de 5 solicitudes cada 15 minutos.
- Header `RateLimit-Remaining` para evidenciar las solicitudes restantes.
- **Sanitización contra NoSQL injection** mediante `express-mongo-sanitize`.
- Validación de datos mediante **Zod**.
- Rechazo de contenido HTML en campos de texto para reducir riesgos de XSS.
- Límite de tamaño para los cuerpos JSON y URL encoded.
- Errores controlados sin enviar stack traces al cliente.
- Autenticación mediante JWT.
- Cookies `HttpOnly` para el refresh token.

## 📌 Endpoints

### Autenticación

| Método | Ruta | Acceso |
|---|---|---|
| POST | `/api/v1/auth/register` | Público + rate limit |
| POST | `/api/v1/auth/login` | Público + rate limit |
| POST | `/api/v1/auth/refresh` | Cookie de refresh token |
| POST | `/api/v1/auth/logout` | Autenticado |
| GET | `/api/v1/auth/me` | Autenticado |

### Servicios

| Método | Ruta | Acceso |
|---|---|---|
| GET | `/api/v1/services` | Público |
| GET | `/api/v1/services/:id` | Público |
| POST | `/api/v1/services` | Autenticado |
| PATCH | `/api/v1/services/:id` | Dueño o admin |
| DELETE | `/api/v1/services/:id` | Solo admin |

### Salud de la API

| Método | Ruta | Acceso |
|---|---|---|
| GET | `/api/v1/health` | Público |

## 📝 Ejemplo para crear un servicio

```json
{
  "name": "Poda de Jardines",
  "description": "Poda y mantenimiento de plantas ornamentales",
  "price": 80000,
  "duration": 120,
  "available": true
}
```

## ⚙️ Instalación

Instalar dependencias:

```bash
pnpm install
```

Crear el archivo `.env` a partir de `.env.example` y configurar MongoDB y los secretos JWT:

```text
PORT=3000
MONGODB_URI=mongodb://localhost:27017/proyecto-semana-08
JWT_ACCESS_SECRET=una_clave_segura_diferente
JWT_REFRESH_SECRET=otra_clave_segura_diferente
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
NODE_ENV=development
```

Compilar:

```bash
pnpm build
```

Ejecutar en desarrollo:

```bash
pnpm dev
```

La API queda disponible en:

```text
http://localhost:3000
```

## 🧪 Pruebas de seguridad

Las pruebas se realizan con Thunder Client o Postman.

### RBAC

1. Registrar un usuario normal.
2. Iniciar sesión como usuario.
3. Crear un servicio.
4. Intentar eliminar un servicio con el usuario normal → **403 Forbidden**.
5. Iniciar sesión como administrador.
6. Eliminar el servicio → **200 OK**.
7. Consultar una ruta protegida sin token → **401 Unauthorized**.

### Helmet

Comprobar en los headers de respuesta, entre otros:

```text
X-Content-Type-Options: nosniff
```

También se pueden evidenciar los demás headers agregados por Helmet.

### Rate limiting

Las rutas de registro y login tienen un límite de **5 solicitudes cada 15 minutos**. Al superar el límite se espera:

```text
429 Too Many Requests
```

Y se puede evidenciar:

```text
RateLimit-Remaining: 0
```

### CORS

La API utiliza una whitelist. Los orígenes permitidos actualmente son:

- `http://localhost:5173`
- `http://localhost:3001`

No se utiliza `cors()` con `*`.

### NoSQL injection

Los datos recibidos se sanitizan antes de llegar a las rutas mediante `express-mongo-sanitize` y los cuerpos de los servicios se validan con Zod.

## 📸 Evidencias

Guardar las capturas de Thunder Client en:

```text
Docs/capturas/
```

Capturas recomendadas:

1. `01-register.png`
2. `02-login.png`
3. `03-helmet-headers.png`
4. `04-create-service.png`
5. `05-update-own-service.png`
6. `06-401-no-token.png`
7. `07-403-user-delete.png`
8. `08-200-admin-delete.png`
9. `09-rate-limit-429.png`
10. `10-cors-whitelist.png`
11. `11-nosql-injection.png`

## 📁 Estructura principal

```text
starter/
├── src/
│   ├── config/
│   │   └── security.ts
│   ├── controllers/
│   │   ├── auth.controller.ts
│   │   ├── service.controller.ts
│   │   └── user.controller.ts
│   ├── middlewares/
│   │   ├── auth.middleware.ts
│   │   ├── errorHandler.ts
│   │   ├── notFound.ts
│   │   └── requireRole.ts
│   ├── models/
│   │   ├── service.model.ts
│   │   └── user.model.ts
│   ├── routes/
│   │   ├── auth.routes.ts
│   │   ├── service.routes.ts
│   │   └── user.routes.ts
│   ├── schemas/
│   │   ├── auth.schema.ts
│   │   └── service.schema.ts
│   ├── services/
│   │   ├── auth.service.ts
│   │   └── service.service.ts
│   └── app.ts
├── Docs/
│   └── capturas/
├── .env.example
├── package.json
└── tsconfig.json
```
