# OnlyFlans

OnlyFlans es una aplicación web completa para apoyar creadores mediante donaciones simbólicas llamadas **flanes**.

Incluye dos aplicaciones desplegables:

- `backend/`: API REST con Node.js, Express, Sequelize, PostgreSQL, JWT, Zod y soporte de imágenes con Cloudinary o almacenamiento local.
- `frontend/`: cliente React + Vite que consume la API.

El proyecto implementa las reglas documentadas en `docs/`: roles separados, perfil público de creador, una meta opcional por creador, publicaciones bloqueadas hasta donar, donaciones en flanes, acceso permanente al creador, favoritos, feed, comentarios privados para el creador y reportes filtrados por fecha.

## Funcionalidades implementadas

### Autenticación

- Registro con rol `CREATOR` o `FOLLOWER`.
- Login con JWT.
- Logout en frontend.
- Contraseñas hasheadas con bcrypt.
- Protección por token y rol.

### Creador

- Perfil público creado automáticamente al registrarse.
- Edición de nombre público único y biografía.
- Subida/reemplazo de foto y banner con Cloudinary o almacenamiento local.
- Meta única opcional con título y descripción.
- CRUD de publicaciones con texto obligatorio e imagen opcional.
- Dashboard con publicaciones propias y comentarios recibidos.
- Reporte de ingresos por rango de fechas.

### Seguidor

- Búsqueda de creadores por nombre público.
- Perfil público con foto, banner, biografía y meta antes de donar.
- Donación simulada de uno o varios flanes.
- 1 flan = Bs. 10.
- Donar desbloquea acceso permanente al creador completo.
- Donar agrega el creador a favoritos automáticamente.
- Favoritos independientes del acceso.
- Feed con publicaciones de creadores desbloqueados.
- Comentarios en publicaciones desbloqueadas; solo los ve el creador.
- Historial de donaciones filtrable por fecha y nombre del creador.

## Requisitos

- Node.js LTS recomendado: 20 o superior.
- npm.
- PostgreSQL o NeonDB.
- Cloudinary opcional. Si no se configura, el backend usa almacenamiento local en `backend/public/uploads`.

## Instalación local

```bash
npm run install:all
```

Crear `backend/.env`:

```env
PORT=4000
NODE_ENV=development
DATABASE_URL=postgresql://user:password@host.neon.tech/onlyflans?sslmode=require
JWT_SECRET=change_me_to_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
SERVER_URL=http://localhost:4000
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

Crear `frontend/.env`:

```env
VITE_API_URL=http://localhost:4000/api
```

Ejecutar migraciones y seeders:

```bash
cd backend
npm run db:migrate
npm run seed
```

Levantar backend:

```bash
cd backend
npm run dev
```

Levantar frontend:

```bash
cd frontend
npm run dev
```

## Assets demo incluidos

El proyecto ahora incluye imágenes demo locales dentro de `backend/public/demo/` y el backend las expone en `GET /static/...`.

Asignación principal:

- `Ana Creativa`: foto de perfil, banner de estudio artístico y una publicación ilustrada.
- `Bruno Sonoro`: foto de perfil, banner de home studio y dos publicaciones con imágenes.
- También se incluyen retratos adicionales en `backend/public/demo/reference/` como material de referencia visual.

Esto permite correr `npm run seed` sin depender de URLs externas para los datos de prueba.

## Cuentas demo

Todas usan contraseña:

```txt
Password123!
```

Creadores:

```txt
ana.creator@example.com
bruno.creator@example.com
```

Seguidores:

```txt
carla.follower@example.com
diego.follower@example.com
```

## Scripts backend

```bash
npm run dev          # desarrollo
npm start            # producción
npm run db:migrate   # migraciones Sequelize
npm run db:undo      # revierte última migración
npm run seed         # datos demo idempotentes
```

## Scripts frontend

```bash
npm run dev
npm run build
npm run preview
```

## Deploy backend en Render

El repositorio incluye `render.yaml` para un servicio web con `rootDir: backend`.

Variables requeridas en Render:

- `DATABASE_URL`
- `JWT_SECRET`
- `CLIENT_URL`
- `SERVER_URL`
- `CLOUDINARY_CLOUD_NAME` (opcional)
- `CLOUDINARY_API_KEY` (opcional)
- `CLOUDINARY_API_SECRET` (opcional)

Comandos si se configura manualmente:

```txt
Root Directory: backend
Build Command: npm install && npm run db:migrate
Start Command: npm start
```

## Deploy frontend en Netlify

El frontend incluye `frontend/netlify.toml`.

Variables requeridas:

```env
VITE_API_URL=https://tu-backend.onrender.com/api
```

Comandos manuales:

```txt
Base directory: frontend
Build command: npm run build
Publish directory: dist
```

## Guías finales

- `docs/ENTREGA_FINAL.md`: pasos de ejecución, validación y checklist final.
- `docs/ASSETS_DEMO.md`: asignación de imágenes demo a seeders.

## API principal

Todas las rutas están bajo `/api`.

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/logout`
- `GET /creator/profile`
- `PUT /creator/profile`
- `POST /creator/profile/photo`
- `POST /creator/profile/banner`
- `GET /creator/goal`
- `PUT /creator/goal`
- `DELETE /creator/goal`
- `POST /creator/posts`
- `GET /creator/posts`
- `PUT /creator/posts/:postId`
- `DELETE /creator/posts/:postId`
- `GET /creator/dashboard`
- `GET /creator/comments`
- `GET /creator/income-report?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD`
- `GET /creators?publicName=texto&page=1&limit=10`
- `GET /creators/:creatorId`
- `GET /creators/:creatorId/posts`
- `GET /creators/:creatorId/goal`
- `POST /donations`
- `GET /favorites`
- `POST /favorites/:creatorId`
- `DELETE /favorites/:creatorId`
- `GET /feed`
- `POST /posts/:postId/comments`
- `GET /follower/donations?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD&creatorName=texto`
