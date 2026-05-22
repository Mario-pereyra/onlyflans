# Feed - Publicaciones desbloqueadas del seguidor

## Objetivo

Mostrar al seguidor un feed tipo muro con publicaciones de los creadores a los que ya donó al menos una vez.

## Regla de acceso

El feed solo incluye publicaciones de creadores para los que existe acceso permanente del seguidor.

El acceso permanente se crea cuando el seguidor dona al menos 1 flan al creador.

## Interpretación de "creadores a los que sigue"

Para este proyecto, como el práctico no define una funcionalidad separada de "seguir", se interpreta que un creador seguido para el feed es un creador al que el seguidor ya donó.

Favoritos no equivale a seguir y no afecta directamente el feed.

## Endpoint recomendado

`GET /api/feed`

Rol requerido: `FOLLOWER`

## Datos visibles por publicación

Cada publicación del feed debe mostrar:

- `postId`: identificador de la publicación.
- `creatorId`: identificador del creador para navegar al perfil.
- `creatorName`: nombre público del creador.
- `creatorProfileImageUrl`: foto de perfil del creador.
- `text`: texto de la publicación.
- `imageUrl`: imagen de la publicación, si existe.
- `createdAt`: fecha de publicación.

Los comentarios no se muestran en el feed porque solo son visibles para el creador.

## Ordenamiento

Las publicaciones se muestran ordenadas por fecha de publicación descendente, de más recientes a más antiguas.

## Respuesta esperada

```json
{
  "posts": [
    {
      "postId": "post-id",
      "creatorId": "creator-profile-id",
      "creatorName": "Ana Creativa",
      "creatorProfileImageUrl": "https://...",
      "text": "Nueva publicación para mis seguidores.",
      "imageUrl": "https://...",
      "createdAt": "2026-05-25T10:00:00.000Z"
    }
  ]
}
```

## Estados de interfaz

La vista debe contemplar:

- Estado de carga.
- Estado vacío si el seguidor aún no donó a ningún creador.
- Estado vacío si los creadores desbloqueados todavía no publicaron.
- Estado de error si falla la carga del feed.

## Reglas de autorización

- Solo usuarios con rol SEGUIDOR pueden acceder al feed.
- El feed solo muestra publicaciones desbloqueadas por donación.
- Un creador no puede acceder al feed de seguidores.
- Un seguidor no puede ver publicaciones de creadores a los que no donó.

## Paginación

Este listado usará paginación simple con:

- `page`
- `limit`

La respuesta debe incluir:

```json
{
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalItems": 0,
    "totalPages": 0
  }
}
```

