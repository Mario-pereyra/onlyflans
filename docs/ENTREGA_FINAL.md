# Entrega final revisada - OnlyFlans

## Estado general

Proyecto full-stack listo para revisión académica y despliegue básico.

Incluye:

- Backend Node.js + Express.
- Base de datos PostgreSQL con Sequelize.
- Autenticación JWT.
- Separación por roles `CREATOR` y `FOLLOWER`.
- Frontend React + Vite.
- Seeders demo con imágenes locales.
- Configuración para Render y Netlify.
- Documentación funcional en `docs/`.

## Cómo ejecutar localmente

### 1. Instalar dependencias

```bash
npm run install:all
```

### 2. Configurar backend

Crear `backend/.env` desde `backend/.env.example`.

Variables mínimas:

```env
PORT=4000
NODE_ENV=development
DATABASE_URL=postgresql://usuario:password@host:puerto/base
JWT_SECRET=clave_larga_segura
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
SERVER_URL=http://localhost:4000
```

Cloudinary es opcional. Si no se configura, las subidas se guardan localmente.

### 3. Configurar frontend

Crear `frontend/.env` desde `frontend/.env.example`.

```env
VITE_API_URL=http://localhost:4000/api
```

### 4. Migrar y cargar datos demo

```bash
cd backend
npm run db:migrate
npm run seed
```

### 5. Levantar servicios

Backend:

```bash
cd backend
npm run dev
```

Frontend:

```bash
cd frontend
npm run dev
```

## Cuentas demo

Contraseña para todas:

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

## Validación realizada en esta revisión

Se verificó:

- Estructura de monorepo.
- Existencia de backend y frontend separados.
- Presencia de documentación en `docs/`.
- Sintaxis de todos los archivos JavaScript del backend y seeders.
- Importación de la app Express sin iniciar conexión real a base de datos.
- Endpoint `/api/health`.
- Servicio estático de imágenes demo en `/static/demo/...`.
- Build de producción del frontend con Vite.
- Seeders referenciando assets locales en lugar de URLs externas.
- Limpieza de archivos generados antes de empaquetar.

## Alcance funcional cubierto

### Autenticación

- Registro.
- Login.
- Logout cliente/API.
- JWT.
- Roles.

### Creador

- Perfil público automático.
- Edición de perfil.
- Foto de perfil y banner.
- Meta única.
- Publicaciones con texto e imagen opcional.
- Dashboard con comentarios.
- Reporte de ingresos por fechas.

### Seguidor

- Búsqueda de creadores.
- Perfil público visible antes de donar.
- Publicaciones bloqueadas antes de donar.
- Donación simulada en flanes.
- Acceso permanente al creador tras donar.
- Favoritos.
- Feed de creadores desbloqueados.
- Comentarios en publicaciones desbloqueadas.
- Historial de donaciones filtrable.

## Notas de despliegue

### Backend en Render

Usar `render.yaml` o configurar manualmente:

```txt
Root Directory: backend
Build Command: npm install && npm run db:migrate
Start Command: npm start
```

Variables recomendadas:

```env
NODE_ENV=production
DATABASE_URL=postgresql://...
JWT_SECRET=...
JWT_EXPIRES_IN=7d
CLIENT_URL=https://tu-frontend.netlify.app
SERVER_URL=https://tu-backend.onrender.com
```

Cloudinary recomendado para producción real.

### Frontend en Netlify

Configurar:

```txt
Base directory: frontend
Build command: npm run build
Publish directory: dist
```

Variable:

```env
VITE_API_URL=https://tu-backend.onrender.com/api
```


## Auditoría de dependencias

Resultado de revisión:

- Frontend: `npm audit --omit=dev` sin vulnerabilidades.
- Backend: `npm audit --omit=dev` reporta 2 vulnerabilidades moderadas transitivas asociadas a `sequelize -> uuid`. No se aplicó `npm audit fix --force` porque propone un cambio incompatible que rompería la versión moderna de Sequelize usada por el proyecto.

## Limitación no ejecutada en revisión local

No se ejecutaron migraciones ni seeders contra una base PostgreSQL real porque este paquete no incluye credenciales de base de datos. Los scripts están presentes y listos para ejecutarse cuando se configure `DATABASE_URL`.
