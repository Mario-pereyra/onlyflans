# ADR 004 - Almacenamiento de imágenes

## Estado

Aceptado

## Decisión

Las imágenes se almacenarán preferentemente en Cloudinary.

Como respaldo para desarrollo, demo y despliegues simples, el backend también soporta almacenamiento local en el servidor bajo `backend/public/uploads`.

## Motivo

Cloudinary sigue siendo la opción principal porque evita depender del filesystem efímero del servidor en muchos proveedores de hosting.

Sin embargo, habilitar un modo local aporta ventajas importantes:

- permite correr la aplicación y probar subida de imágenes sin credenciales externas
- simplifica demos y corrección del práctico
- hace posible versionar assets demo dentro del repositorio
- reduce dependencia de terceros durante desarrollo

## Consecuencias

- La base de datos sigue almacenando una URL pública y un identificador para borrar o reemplazar imágenes.
- En modo Cloudinary, el identificador es el `public_id` remoto.
- En modo local, el identificador usa el prefijo `local:` para referenciar el archivo físico.
- El backend expone archivos estáticos mediante `/static/...`.
