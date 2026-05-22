# Creator Profile - Perfil del creador

## Objetivo

Definir cómo se crea, edita y muestra el perfil público del creador.

## Creación automática del perfil

Cuando un usuario se registra con rol `CREATOR`, el sistema crea automáticamente un perfil público asociado.

Esto evita que exista un usuario creador sin perfil público.

## Valores iniciales

Al registrar un creador, el perfil se crea con:

- `publicName`: igual al `name` del usuario registrado.
- `bio`: cadena vacía.
- `profileImageUrl`: `null`.
- `profileImagePublicId`: `null`.
- `bannerImageUrl`: `null`.
- `bannerImagePublicId`: `null`.

## Campos editables por el creador

El creador puede editar:

- `publicName`: nombre público.
- `bio`: biografía o descripción.
- `profileImageUrl`: mediante subida de foto a Cloudinary o almacenamiento local de desarrollo.
- `bannerImageUrl`: mediante subida de banner a Cloudinary o almacenamiento local de desarrollo.

## Campos no editables desde el perfil

El creador no puede editar desde el perfil:

- `role`.
- `email`.
- `createdAt`.
- `updatedAt`.
- Totales de flanes.
- Donaciones recibidas.

## Endpoint recomendado para obtener perfil propio

`GET /api/creator/profile`

Rol requerido: `CREATOR`

## Endpoint recomendado para editar perfil

`PUT /api/creator/profile`

Body:

```json
{
  "publicName": "Nuevo nombre público",
  "bio": "Nueva biografía del creador"
}
```

## Endpoints recomendados para imágenes

### POST `/api/creator/profile/photo`

Sube o reemplaza la foto de perfil.

### POST `/api/creator/profile/banner`

Sube o reemplaza el banner.

## Respuesta esperada del perfil propio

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

## Reglas de autorización

- Solo usuarios con rol `CREATOR` tienen perfil de creador.
- Solo el creador dueño puede editar su perfil.
- Un seguidor no puede crear ni editar perfil de creador.
- Un creador no puede editar el perfil de otro creador.

## Nombre público único

El `publicName` del creador debe ser único.

Cuando el creador edita su perfil, el backend debe verificar que el nuevo nombre público no esté usado por otro creador.

Si ya está usado, el sistema responde con error `409 Conflict`.

Esto es necesario porque la búsqueda de creadores se realiza únicamente por nombre público.
