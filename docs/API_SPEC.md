# API Spec - OnlyFlans

Base URL local: `http://localhost:4000/api`

## Auth

### POST `/auth/register`

Registra un usuario nuevo.

Body:

```json
{
  "name": "Mario",
  "email": "mario@example.com",
  "password": "Password123!",
  "role": "CREATOR"
}
```

Reglas:

- `name`: obligatorio.
- `email`: obligatorio, formato email y único.
- `password`: obligatorio, mínimo 8 caracteres.
- `role`: `CREATOR` o `FOLLOWER`.
- El rol no es editable después del registro.

Respuesta:

```json
{
  "token": "jwt-token",
  "user": {
    "userId": "user-id",
    "name": "Mario",
    "email": "mario@example.com",
    "role": "CREATOR"
  }
}
```

### POST `/auth/login`

Inicia sesión.

Body:

```json
{
  "email": "mario@example.com",
  "password": "Password123!"
}
```

Respuesta:

```json
{
  "token": "jwt-token",
  "user": {
    "userId": "user-id",
    "name": "Mario",
    "email": "mario@example.com",
    "role": "FOLLOWER"
  }
}
```

### POST `/auth/logout`

Cierra sesión desde el cliente eliminando el token JWT.

## Creator Profile

### Regla de creación automática

Cuando un usuario se registra con rol `CREATOR`, el sistema crea automáticamente un perfil público asociado.

Valores iniciales:

```json
{
  "publicName": "name del usuario",
  "bio": "",
  "profileImageUrl": null,
  "bannerImageUrl": null
}
```

### GET `/creator/profile`

Obtiene el perfil del creador autenticado.

Rol requerido: `CREATOR`

Respuesta:

```json
{
  "creatorProfile": {
    "creatorId": "creator-profile-id",
    "userId": "user-id",
    "publicName": "Mario",
    "bio": "",
    "profileImageUrl": null,
    "bannerImageUrl": null,
    "createdAt": "2026-05-25T10:00:00.000Z",
    "updatedAt": "2026-05-25T10:00:00.000Z"
  }
}
```

### PUT `/creator/profile`

Edita nombre público y biografía.

Rol requerido: `CREATOR`

Body:

```json
{
  "publicName": "Nuevo nombre público",
  "bio": "Nueva biografía"
}
```

### POST `/creator/profile/photo`

Sube o reemplaza la foto de perfil.

Rol requerido: `CREATOR`

### POST `/creator/profile/banner`

Sube o reemplaza el banner.

Rol requerido: `CREATOR`

## Public Creators

- GET `/creators`
- GET `/creators/:creatorId`

## Goal

Cada creador puede tener una sola meta de apoyo.

### GET `/creator/goal`

Obtiene la meta del creador autenticado.

Rol requerido: `CREATOR`

### PUT `/creator/goal`

Crea o actualiza la meta del creador autenticado.

Rol requerido: `CREATOR`

Body:

```json
{
  "title": "Nueva cámara",
  "description": "Quiero mejorar la calidad de mi contenido."
}
```

### DELETE `/creator/goal`

Elimina la meta del creador autenticado.

Rol requerido: `CREATOR`

### GET `/creators/:creatorId/goal`

Obtiene la meta visible en el perfil público del creador.

Rol recomendado: `FOLLOWER`

## Posts

- POST `/creator/posts`
- GET `/creator/posts`
- GET `/creators/:creatorId/posts`

## Donations

### POST `/donations`

Registra una donación simbólica de flanes.

Rol requerido: `FOLLOWER`

Body:

```json
{
  "creatorId": "creator-profile-id",
  "flanQuantity": 3
}
```

Reglas:

- `flanQuantity` debe ser mínimo 1.
- 1 flan equivale a Bs. 10.
- El pago es simulado.
- El sistema registra la cantidad de flanes.
- Un seguidor puede donar varias veces al mismo creador.
- La primera donación crea `creator_access`.
- Las siguientes donaciones no duplican `creator_access`.

Respuesta:

```json
{
  "message": "Donación realizada correctamente",
  "donation": {
    "creatorName": "Ana Creativa",
    "flanQuantity": 3,
    "equivalentBs": 30,
    "createdAt": "2026-05-25T10:00:00.000Z"
  },
  "accessGranted": true
}
```

## Comments

- POST `/posts/:postId/comments`
- GET `/creator/comments`

## Favorites

### GET `/favorites`

Lista los creadores favoritos del seguidor autenticado.

Rol requerido: `FOLLOWER`

Respuesta:

```json
{
  "favorites": [
    {
      "creatorId": "creator-profile-id",
      "publicName": "Ana Creativa",
      "bio": "Creo contenido de arte y diseño.",
      "profileImageUrl": "https://...",
      "isFavorite": true,
      "hasDonated": false
    }
  ]
}
```

### POST `/favorites/:creatorId`

Marca un creador como favorito.

Rol requerido: `FOLLOWER`

### DELETE `/favorites/:creatorId`

Quita un creador de favoritos.

Rol requerido: `FOLLOWER`

Regla: favoritos no desbloquea publicaciones y no afecta directamente el feed.

## Feed

### GET `/feed`

Obtiene el feed del seguidor autenticado.

Rol requerido: `FOLLOWER`

Regla: solo devuelve publicaciones de creadores a los que el seguidor ya donó al menos una vez.

Respuesta:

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

Orden: `createdAt DESC`.

## Regla de publicaciones

Los endpoints de creación de publicaciones aceptan:
- `text`: obligatorio.
- `image`: opcional mediante `multipart/form-data`.

No se aceptan publicaciones con solo imagen.


## Creator Dashboard

### GET `/creator/dashboard`

Obtiene la página principal privada del creador autenticado.

Rol requerido: `CREATOR`

Respuesta:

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
          "content": "Comentario del seguidor",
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

## Creator Income Report

### GET `/creator/income-report?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD`

Obtiene el reporte de ingresos del creador autenticado.

Rol requerido: `CREATOR`

Query params:

- `startDate`: fecha de inicio.
- `endDate`: fecha final.

La respuesta debe exponer datos útiles para la interfaz, no identificadores técnicos de donación.

Respuesta:

```json
{
  "filters": {
    "startDate": "2026-05-01",
    "endDate": "2026-05-31"
  },
  "summary": {
    "totalFlans": 18,
    "totalBs": 180,
    "donationsCount": 3
  },
  "donations": [
    {
      "followerName": "Nombre del seguidor",
      "flanQuantity": 5,
      "equivalentBs": 50,
      "createdAt": "2026-05-25T14:30:00.000Z"
    }
  ]
}
```

## Follower Donation History

### GET `/follower/donations?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD&creatorName=texto`

Obtiene el historial de donaciones realizadas por el seguidor autenticado.

Rol requerido: `FOLLOWER`

Query params:

- `startDate`: fecha de inicio.
- `endDate`: fecha final.
- `creatorName`: nombre del creador.

La respuesta debe exponer datos útiles para la interfaz, no identificadores técnicos de donación.

Respuesta:

```json
{
  "filters": {
    "startDate": "2026-05-01",
    "endDate": "2026-05-31",
    "creatorName": "Ana"
  },
  "summary": {
    "totalFlansDonated": 12,
    "totalBsDonated": 120,
    "donationsCount": 2
  },
  "donations": [
    {
      "creatorName": "Ana Creativa",
      "flanQuantity": 7,
      "equivalentBs": 70,
      "createdAt": "2026-05-25T16:10:00.000Z"
    }
  ]
}
```

## Creator Search

### GET `/creators?publicName=texto`

Busca creadores por nombre público.

Rol recomendado: `FOLLOWER`

Query params:

- `publicName`: texto usado para buscar por nombre público.

La búsqueda no se realiza por biografía, email, metas ni publicaciones.

Respuesta:

```json
{
  "creators": [
    {
      "creatorId": "creator-profile-id",
      "publicName": "Ana Creativa",
      "bio": "Creo contenido de arte y diseño.",
      "profileImageUrl": "https://...",
      "bannerImageUrl": "https://...",
      "isFavorite": true,
      "hasDonated": false
    }
  ]
}
```

## Creator Public Profile

### GET `/creators/:creatorId`

Obtiene el perfil público de un creador.

Rol recomendado: `FOLLOWER`

Datos siempre devueltos:

- `creatorId`
- `publicName`
- `bio`
- `profileImageUrl`
- `bannerImageUrl`
- `goal`
- `isFavorite`
- `hasDonated`

Si `goal` no existe, debe venir como `null`.

Si `hasDonated = false`, `posts` debe venir vacío.

Si `hasDonated = true`, `posts` debe incluir las publicaciones del creador.

Respuesta sin donación:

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

Respuesta sin meta:

```json
{
  "creatorId": "creator-profile-id",
  "publicName": "Ana Creativa",
  "bio": "Creo contenido de arte y diseño.",
  "profileImageUrl": "https://...",
  "bannerImageUrl": "https://...",
  "isFavorite": false,
  "hasDonated": false,
  "goal": null,
  "posts": []
}
```

Respuesta con donación:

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

## Pagination

Los endpoints de listados grandes usan paginación simple.

Query params comunes:

- `page`: número de página. Default: `1`.
- `limit`: cantidad de elementos por página. Default: `10`. Máximo: `50`.

Estructura estándar:

```json
{
  "items": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalItems": 0,
    "totalPages": 0
  }
}
```

Endpoints paginados:

- `GET /feed?page=1&limit=10`
- `GET /creators?publicName=ana&page=1&limit=10`
- `GET /favorites?page=1&limit=10`
- `GET /follower/donations?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD&creatorName=ana&page=1&limit=10`
- `GET /creator/income-report?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD&page=1&limit=10`

## CRUD Permissions

Reglas generales:

- El creador puede editar y eliminar únicamente sus propios recursos.
- El seguidor puede crear donaciones, comentarios y favoritos.
- El seguidor puede eliminar favoritos propios.
- Donaciones no se editan ni eliminan desde la interfaz.
- Comentarios no se editan ni eliminan desde la interfaz.

Endpoints relacionados:

- `PUT /creator/profile`
- `POST /creator/profile/photo`
- `POST /creator/profile/banner`
- `GET /creator/goal`
- `PUT /creator/goal`
- `DELETE /creator/goal`
- `POST /creator/posts`
- `PUT /creator/posts/:postId`
- `DELETE /creator/posts/:postId`
- `POST /favorites/:creatorId`
- `DELETE /favorites/:creatorId`

## Optional Creator Goal

La meta del creador es opcional.

En `GET /creators/:creatorId`, si el creador no tiene meta, la respuesta debe devolver:

```json
{
  "goal": null
}
```

La ausencia de meta no impide donar ni ver el perfil público.

Mensaje sugerido de interfaz:

```txt
Este creador aún no definió una meta de apoyo.
```

## Delete Rules

### DELETE `/creator/posts/:postId`

Elimina una publicación propia del creador autenticado.

Rol requerido: `CREATOR`

Reglas:

- Solo el creador dueño puede eliminar la publicación.
- La eliminación es física.
- Los comentarios asociados se eliminan junto con la publicación.
- El acceso permanente de seguidores al creador no se modifica.

Respuesta sugerida:

```json
{
  "message": "Publicación eliminada correctamente"
}
```

## Goal Deletion

### DELETE `/creator/goal`

Elimina la meta del creador autenticado.

Rol requerido: `CREATOR`

Reglas:

- Solo elimina la meta del creador autenticado.
- El perfil público queda con `goal: null`.
- No elimina donaciones.
- No elimina publicaciones.
- No elimina accesos permanentes.
- No modifica reportes ni historiales.

Respuesta sugerida:

```json
{
  "message": "Meta eliminada correctamente"
}
```

## Favorites and Donations Relation

Favoritos y donaciones tienen propósitos distintos, pero una donación también agrega automáticamente al creador a favoritos si no estaba.

Reglas:
- `POST /favorites/:creatorId` no requiere donación previa.
- `POST /favorites/:creatorId` no crea `creator_access`.
- `POST /donations` no requiere que el creador esté previamente en favoritos.
- `POST /donations` crea `creator_access` si no existe.
- `POST /donations` crea `favorite` si no existe.
- `POST /donations` no duplica favoritos existentes.
- `GET /feed` se basa en `creator_access`, no solo en favoritos.


## Remove Favorite With Access

### DELETE `/favorites/:creatorId`

Quita un creador de favoritos.

Rol requerido: `FOLLOWER`

Reglas:

- Elimina el registro de `favorites`.
- No elimina `creator_access`.
- No elimina donaciones.
- No bloquea publicaciones desbloqueadas.
- No saca publicaciones del feed si el seguidor ya donó.

Respuesta sugerida:

```json
{
  "message": "Creador eliminado de favoritos"
}
```

## Images Cloudinary

Regla general:

- Las imágenes se suben a Cloudinary si está configurado; si no, se guardan localmente en `backend/public/uploads` y se sirven por `/static/uploads/...`.
- La base de datos guarda `url` y `public_id`.
- Al reemplazar una imagen, se elimina la anterior usando `public_id` en Cloudinary o `local:` en almacenamiento local.

Endpoints relacionados:

### POST `/creator/profile/photo`

Reemplaza la foto de perfil.

Rol requerido: `CREATOR`

Reglas:
- Sube nueva imagen.
- Actualiza URL y `public_id`.
- Borra la foto anterior si existía.

### POST `/creator/profile/banner`

Reemplaza el banner.

Rol requerido: `CREATOR`

Reglas:
- Sube nuevo banner.
- Actualiza URL y `public_id`.
- Borra el banner anterior si existía.

### PUT `/creator/posts/:postId`

Si reemplaza la imagen del post:
- Sube nueva imagen.
- Actualiza URL y `public_id`.
- Borra la imagen anterior si existía.

### DELETE `/creator/posts/:postId`

Si el post tenía imagen:
- Borra la imagen asociada de Cloudinary o del almacenamiento local.
- Elimina el post y sus comentarios asociados.

## Validation Rules

Reglas generales de validación:

| Campo | Mínimo | Máximo | Observación |
|---|---:|---:|---|
| `post.text` | 1 | 2000 | Obligatorio |
| `comment.content` | 1 | 500 | Obligatorio |
| `goal.title` | 3 | 100 | Obligatorio |
| `goal.description` | 10 | 500 | Obligatorio |
| `creatorProfile.bio` | 0 | 500 | Opcional |
| `creatorProfile.publicName` | 2 | 100 | Obligatorio |
| `auth.password` | 8 | 100 | Obligatorio |
| `donation.flanQuantity` | 1 | - | Entero obligatorio |

Error de validación recomendado:

```json
{
  "message": "Datos inválidos",
  "errors": {}
}
```

## Unique Public Name

El `publicName` del creador debe ser único.

Aplica a:

- Registro de usuario con rol `CREATOR`.
- Edición del perfil de creador mediante `PUT /creator/profile`.

Si el nombre público ya existe, la API debe responder:

```json
{
  "message": "El nombre público ya está en uso"
}
```

Código HTTP recomendado:

`409 Conflict`

## Demo Seeders

El proyecto incluirá seeders para datos de prueba.

Datos mínimos:

- 2 creadores.
- 2 seguidores.
- 1 meta por creador.
- 3 publicaciones por creador.
- Donaciones.
- Comentarios.
- Favoritos.
- Accesos permanentes.

Comando sugerido:

```bash
npm run seed
```

Los seeders no forman parte de la API pública; son una herramienta de desarrollo/demo.

## UUID Strategy

Los identificadores de entidades principales son UUID.

Ejemplos:

- `creatorId`
- `postId`
- `goalId`
- `commentId`

Los parámetros de ruta deben validarse como UUID.

Ejemplo de error sugerido:

```json
{
  "message": "ID inválido"
}
```

Código HTTP recomendado:

`400 Bad Request`
