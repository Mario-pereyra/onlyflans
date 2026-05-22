# Delete Rules - Reglas de eliminación

## Objetivo

Definir qué sucede cuando se eliminan recursos que tienen datos relacionados.

## Eliminación de publicaciones

Se usará borrado físico para publicaciones.

Cuando un creador elimina una publicación propia:

- La publicación se elimina de la base de datos.
- Los comentarios asociados a esa publicación también se eliminan.
- La publicación deja de aparecer en el dashboard del creador.
- La publicación deja de aparecer en el perfil público desbloqueado.
- La publicación deja de aparecer en el feed de los seguidores.
- El acceso permanente del seguidor al creador no se elimina.

## Motivo

Los comentarios dependen directamente de la publicación. Si la publicación ya no existe, sus comentarios no deben aparecer en ninguna vista.

## Relación con acceso al creador

Eliminar una publicación no elimina el acceso del seguidor al creador.

El acceso está asociado al creador mediante:

`creator_access(follower_id, creator_id)`

No está asociado a publicaciones individuales.

## Configuración recomendada en base de datos

Relación:

- `Post hasMany Comment`
- `Comment belongsTo Post`

Regla recomendada:

- `ON DELETE CASCADE` entre `posts` y `comments`.

## Reglas de autorización

- Solo el creador dueño puede eliminar sus publicaciones.
- Un creador no puede eliminar publicaciones de otro creador.
- Un seguidor no puede eliminar publicaciones.
- Un seguidor no puede eliminar comentarios.


## Eliminación de meta

Cuando el creador elimina su meta:

- Se elimina la meta.
- El perfil público queda con `goal: null`.
- No se eliminan donaciones.
- No se eliminan publicaciones.
- No se eliminan comentarios.
- No se eliminan favoritos.
- No se eliminan registros de `creator_access`.

La meta no controla acceso; solo sirve como incentivo para donar.

## Eliminación de imágenes

Cuando se reemplaza una imagen existente, se elimina la imagen anterior usando su identificador: `public_id` en Cloudinary o prefijo `local:` en almacenamiento local.

Aplica a:
- Foto de perfil.
- Banner.
- Imagen de publicación.

Cuando se elimina una publicación que tiene imagen:
- Se elimina la imagen asociada de Cloudinary o del almacenamiento local, según corresponda.
- Se elimina la publicación.
- Se eliminan los comentarios asociados.

La base de datos debe mantener `public_id` para permitir esta operación.
