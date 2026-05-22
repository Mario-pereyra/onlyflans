# Implementation Notes - OnlyFlans

## Alcance implementado

Se implementó una versión full-stack desplegable según los documentos de `docs/` y el enunciado del práctico.

### Backend

- API REST en Express bajo `/api`.
- Autenticación JWT.
- Roles `CREATOR` y `FOLLOWER` con middlewares de autorización.
- Sequelize + PostgreSQL/NeonDB.
- Migración única para crear todas las tablas principales.
- UUID en entidades principales.
- Validación con Zod.
- Cloudinary para foto de perfil, banner e imagen de publicación.
- Seeders demo idempotentes.

### Frontend

- React + Vite.
- Rutas públicas, protegidas y por rol.
- Registro, login y logout.
- Búsqueda y perfil público de creadores.
- Panel de creador con perfil, meta, imágenes, publicaciones, comentarios y reporte.
- Panel de seguidor con feed, favoritos e historial.
- Donaciones simuladas y comentarios.

## Reglas de negocio cubiertas

- Un usuario tiene un único rol no editable.
- El perfil de creador se crea automáticamente al registrarse.
- `publicName` del creador es único.
- Cada creador tiene una sola meta opcional.
- Las publicaciones requieren texto; la imagen es opcional.
- Los seguidores no ven publicaciones antes de donar.
- La donación desbloquea acceso permanente al creador completo.
- Donar agrega el creador a favoritos automáticamente.
- Quitar favorito no elimina donaciones ni acceso.
- Los comentarios solo son visibles para el creador dueño de la publicación.
- El feed solo muestra publicaciones de creadores con donación previa.
- Reportes e historiales permiten filtros por fecha.

## Validaciones ejecutadas

- `npm install` en frontend.
- `npm run build` en frontend.
- `npm install` en backend.
- Revisión de sintaxis Node de archivos backend con `node -c`.
- Carga de la app Express con `node -e "require('./src/app')"`.

## No ejecutado

- Migraciones reales contra PostgreSQL/NeonDB porque el entorno de trabajo no incluye `DATABASE_URL` real.
- Subida real a Cloudinary porque el entorno no incluye credenciales reales.

## Nota de auditoría npm

`npm audit` en backend reporta 2 vulnerabilidades moderadas heredadas de `sequelize -> uuid`. No se aplicó `npm audit fix --force` porque propone cambios incompatibles con Sequelize estable. Se actualizó `multer` a versión 2.x para evitar el paquete 1.x deprecado.


## Assets demo generados

- Se incorporaron imágenes demo locales en `backend/public/demo/`.
- Los seeders ya no dependen de URLs externas para perfiles, banners y publicaciones demo.
- El backend expone estos archivos mediante `/static/demo/...`.
- Se añadió fallback de almacenamiento local para subidas cuando Cloudinary no está configurado.
