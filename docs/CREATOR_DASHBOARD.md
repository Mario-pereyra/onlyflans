# Creator Dashboard - Página principal del creador

## Objetivo

La página principal del creador permite que el creador vea sus publicaciones y los comentarios recibidos en cada una.

Esta vista es privada del creador autenticado.

## Datos generales de la página

La página deberá mostrar:

- Nombre público del creador.
- Foto de perfil.
- Banner.
- Total de publicaciones.
- Lista de publicaciones ordenadas por fecha de creación descendente.
- Comentarios agrupados por publicación.

## Publicación dentro del dashboard

Cada publicación debe mostrar:

- `postId`: identificador de la publicación.
- `text`: texto de la publicación.
- `imageUrl`: imagen de la publicación, si existe.
- `createdAt`: fecha de creación.
- `updatedAt`: fecha de última actualización.
- `commentsCount`: cantidad total de comentarios recibidos.
- `comments`: lista de comentarios asociados a esa publicación.

## Comentario dentro de una publicación

Cada comentario debe mostrar:

- `commentId`: identificador del comentario.
- `content`: contenido del comentario.
- `createdAt`: fecha de creación del comentario.
- `follower`: datos básicos del seguidor que comentó:
  - `followerId`
  - `name`

No se mostrará email del seguidor en esta vista para evitar exponer datos innecesarios.

## Ordenamiento

- Las publicaciones se muestran de más recientes a más antiguas.
- Los comentarios dentro de cada publicación se muestran de más recientes a más antiguos.

## Reglas de autorización

- Solo un usuario con rol CREADOR puede entrar a esta vista.
- El creador solo puede ver sus propias publicaciones.
- El creador solo puede ver comentarios hechos en sus propias publicaciones.
- Un seguidor no puede acceder a esta vista.
- Un creador no puede ver publicaciones ni comentarios de otro creador.

## Endpoint recomendado

`GET /api/creator/dashboard`

## Respuesta esperada

```json
{
  "creator": {
    "id": "creator-profile-id",
    "publicName": "Nombre público",
    "profileImageUrl": "https://...",
    "bannerImageUrl": "https://..."
  },
  "stats": {
    "postsCount": 3
  },
  "posts": [
    {
      "postId": "post-id",
      "text": "Texto de la publicación",
      "imageUrl": "https://...",
      "createdAt": "2026-05-25T10:00:00.000Z",
      "updatedAt": "2026-05-25T10:00:00.000Z",
      "commentsCount": 2,
      "comments": [
        {
          "commentId": "comment-id",
          "content": "Buen contenido",
          "createdAt": "2026-05-25T11:00:00.000Z",
          "follower": {
            "followerId": "user-id",
            "name": "Nombre del seguidor"
          }
        }
      ]
    }
  ]
}
```

## Estados de interfaz

La vista debe contemplar:

- Estado de carga.
- Estado vacío cuando el creador no tiene publicaciones.
- Estado de publicación sin comentarios.
- Estado de error si falla la carga del dashboard.
