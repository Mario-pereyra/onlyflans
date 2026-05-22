# Creator Public Profile - Perfil público del creador

## Objetivo

Permitir que un seguidor entre al perfil público de un creador, vea su información principal, su meta de apoyo y, si ya donó, sus publicaciones.

## Datos siempre visibles

El perfil público del creador siempre debe mostrar:

- `creatorId`: identificador necesario para acciones de frontend.
- `publicName`: nombre público del creador.
- `bio`: biografía o descripción.
- `profileImageUrl`: foto de perfil.
- `bannerImageUrl`: banner.
- `goal`: meta de apoyo del creador, o `null` si todavía no definió una.
- `isFavorite`: indica si el seguidor lo tiene en favoritos.
- `hasDonated`: indica si el seguidor ya donó al creador.

## Meta

La meta debe mostrar:

- `goalId`
- `title`
- `description`

## Publicaciones bloqueadas

Si `hasDonated` es `false`, el perfil no debe devolver ni mostrar publicaciones.

En ese caso la interfaz debe mostrar un mensaje como:

"Dona flanes para desbloquear las publicaciones de este creador."

## Publicaciones desbloqueadas

Si `hasDonated` es `true`, el perfil también debe mostrar:

- `posts`

Cada publicación debe mostrar:

- `postId`
- `text`
- `imageUrl`, si existe.
- `createdAt`

Los comentarios no se muestran en el perfil público porque solo son visibles para el creador.

## Endpoint recomendado

`GET /api/creators/:creatorId`

Rol recomendado: `FOLLOWER`

## Respuesta esperada sin donación

```json
{
  "creatorId": "creator-profile-id",
  "publicName": "Ana Creativa",
  "bio": "Creo contenido de arte y diseño.",
  "profileImageUrl": "https://...",
  "bannerImageUrl": "https://...",
  "isFavorite": false,
  "hasDonated": false,
  "goal": {
    "goalId": "goal-id",
    "title": "Nuevo equipo",
    "description": "Quiero mejorar la calidad de mis publicaciones."
  },
  "posts": []
}
```

## Respuesta esperada con donación

```json
{
  "creatorId": "creator-profile-id",
  "publicName": "Ana Creativa",
  "bio": "Creo contenido de arte y diseño.",
  "profileImageUrl": "https://...",
  "bannerImageUrl": "https://...",
  "isFavorite": true,
  "hasDonated": true,
  "goal": {
    "goalId": "goal-id",
    "title": "Nuevo equipo",
    "description": "Quiero mejorar la calidad de mis publicaciones."
  },
  "posts": [
    {
      "postId": "post-id",
      "text": "Nueva publicación para mis seguidores.",
      "imageUrl": "https://...",
      "createdAt": "2026-05-25T10:00:00.000Z"
    }
  ]
}
```

## Reglas

- Un seguidor puede ver el perfil público aunque no haya donado.
- Un seguidor no puede ver publicaciones antes de donar.
- Marcar favorito no desbloquea publicaciones.
- Donar al menos 1 flan desbloquea publicaciones de forma permanente.
- Los comentarios no son públicos.


## Meta opcional

La meta puede ser `null`.

Si el creador todavía no definió su meta, el perfil público se muestra igual y la interfaz debe mostrar un estado vacío o mensaje:

"Este creador aún no definió una meta de apoyo."

La ausencia de meta no impide donar ni desbloquear publicaciones.
