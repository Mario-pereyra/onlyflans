# Images - Manejo de imágenes

## Objetivo

Definir cómo se subirán, reemplazarán y eliminarán imágenes en OnlyFlans.

El proyecto prioriza Cloudinary para almacenar:

- Foto de perfil del creador.
- Banner del creador.
- Imagen opcional de publicaciones.

Sin embargo, para facilitar desarrollo, demo y despliegue simple, el backend también soporta almacenamiento local cuando Cloudinary no está configurado.

## Modos soportados

### 1. Cloudinary

Cuando existen estas variables:

- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

las imágenes se suben a Cloudinary.

La base de datos guarda:

- `imageUrl`: URL segura de Cloudinary.
- `imagePublicId`: identificador público de Cloudinary.

### 2. Almacenamiento local

Si Cloudinary no está configurado:

- las imágenes nuevas se guardan en `backend/public/uploads/...`
- el backend las expone por `/static/uploads/...`
- la base de datos guarda una URL absoluta construida con `SERVER_URL`
- `imagePublicId` se guarda con prefijo `local:` para poder eliminar el archivo al reemplazarlo o borrarlo

## Assets demo incorporados

Los datos de prueba usan imágenes locales versionadas en el repositorio:

```txt
backend/public/demo/
```

Estas imágenes se exponen por:

```txt
/static/demo/...
```

## Reemplazo de imagen

Cuando el creador reemplaza una imagen existente, el sistema debe:

1. Subir o guardar la nueva imagen.
2. Guardar la nueva URL y el nuevo identificador en base de datos.
3. Borrar la imagen anterior si corresponde.

Esto aplica a:

- Foto de perfil.
- Banner.
- Imagen de publicación.

## Eliminación de imagen por eliminación de recurso

Si se elimina una publicación que tiene imagen:

- Se elimina la publicación de la base de datos.
- Se eliminan sus comentarios asociados.
- Se elimina la imagen remota o local según el tipo de `imagePublicId`.

Si se elimina o reemplaza una foto/banner:

- Se elimina la imagen anterior.
- Se actualiza la base de datos.

## Motivo

Eliminar imágenes anteriores evita:

- Archivos huérfanos.
- Consumo innecesario de almacenamiento.
- Inconsistencias entre la base de datos y las imágenes.

## Reglas de autorización

- Solo el creador dueño puede reemplazar su foto de perfil.
- Solo el creador dueño puede reemplazar su banner.
- Solo el creador dueño puede reemplazar la imagen de una publicación propia.
- Un seguidor no puede subir ni reemplazar imágenes de creador.
