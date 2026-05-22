# ADR 001 - Stack de despliegue

## Estado

Aceptado

## Decisión

- Frontend: React + Vite + JavaScript, desplegado en Netlify.
- Backend: Node.js + Express + JavaScript, desplegado en Render.
- Base de datos: NeonDB/PostgreSQL.
- ORM: Sequelize.
- Validación: Zod.
- Imágenes: Cloudinary en producción, con fallback local para desarrollo/demo.

## Motivo

Esta arquitectura cumple con el enfoque típico esperado para un práctico de desarrollo web: frontend separado, backend NodeJS con API REST y base de datos relacional.
