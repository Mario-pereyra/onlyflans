# Deployment - Render, Netlify y NeonDB

## Backend en Render

Servicio:

```txt
Web Service
```

Configuración:

```txt
Root Directory: backend
Build Command: npm install && npm run db:migrate
Start Command: npm start
```

Variables de entorno:

```env
NODE_ENV=production
DATABASE_URL=postgresql://...
JWT_SECRET=...
JWT_EXPIRES_IN=7d
CLIENT_URL=https://onlyflans.netlify.app
SERVER_URL=https://onlyflans-api.onrender.com
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

Notas:

- `SERVER_URL` es importante para que los assets demo y el almacenamiento local construyan URLs absolutas correctas.
- Cloudinary es opcional. Si no se configura, el backend usa almacenamiento local en `backend/public/uploads`.
- Los assets demo incluidos en el repositorio quedan accesibles en `/static/demo/...`.

El backend debe escuchar en:

```js
const PORT = process.env.PORT || 4000;
```

## Frontend en Netlify

Configuración:

```txt
Root Directory: frontend
Build Command: npm run build
Publish Directory: dist
```

Variable:

```env
VITE_API_URL=https://onlyflans-api.onrender.com/api
```

Para React Router:

```txt
frontend/public/_redirects
```

Contenido:

```txt
/* /index.html 200
```

## Base de datos en NeonDB

Pasos:

1. Crear proyecto en Neon.
2. Copiar connection string.
3. Configurar `DATABASE_URL`.
4. Ejecutar migraciones.
5. Ejecutar seeders si se requiere demo.

## Migraciones Sequelize

```bash
cd backend
npm run db:migrate
```

## Seeders

```bash
cd backend
npm run seed
```
