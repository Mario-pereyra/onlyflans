# Non-Functional Requirements

## Seguridad

- Contraseñas hasheadas.
- JWT para rutas protegidas.
- Validación de rol en backend.
- Validación de datos con Zod.
- Variables sensibles en `.env` y variables de entorno del deploy.
- CORS restringido al frontend.

## Rendimiento

- Feed ordenado por fecha.
- Filtros de reportes ejecutados desde base de datos.
- Posible paginación en feed, creadores e historiales.

## Mantenibilidad

- Separar frontend y backend.
- Usar controllers, services, models, routes, schemas y middlewares.
- Documentar API, ERD y decisiones técnicas.

## Almacenamiento

- Imágenes en Cloudinary para producción y fallback local para desarrollo/demo.
- En PostgreSQL solo se guardan URL y `public_id`.
- Al reemplazar imágenes, se elimina la imagen anterior en Cloudinary o almacenamiento local, según corresponda.
- Al eliminar publicaciones con imagen, se elimina también la imagen asociada.
- El backend no guarda imágenes en el filesystem.

## Seguridad frontend

- El frontend separa rutas por rol.
- Las rutas protegidas requieren usuario autenticado.
- Las rutas de creador requieren rol CREADOR.
- Las rutas de seguidor requieren rol SEGUIDOR.
- Si el rol no coincide, se redirige al dashboard correspondiente.
- El frontend no es la fuente principal de seguridad; el backend debe validar JWT y rol en cada endpoint protegido.
