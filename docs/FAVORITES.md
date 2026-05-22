# Favorites - Creadores favoritos

## Objetivo

Permitir que el seguidor marque creadores como favoritos para encontrarlos fácilmente y entrar rápido a sus perfiles.

Favoritos no desbloquea publicaciones y no afecta directamente el feed.

## Reglas

- Solo usuarios con rol SEGUIDOR pueden marcar favoritos.
- Un seguidor puede marcar como favorito a cualquier creador aunque todavía no le haya donado.
- Marcar favorito no desbloquea publicaciones.
- Marcar favorito no agrega automáticamente publicaciones al feed.
- El seguidor puede quitar un creador de favoritos.
- Un creador no puede usar favoritos.

## Endpoint para listar favoritos

`GET /api/favorites`

Rol requerido: `FOLLOWER`

## Datos visibles por favorito

Cada favorito debe mostrar:

- `creatorId`: identificador necesario para navegar al perfil.
- `publicName`: nombre público del creador.
- `bio`: biografía breve.
- `profileImageUrl`: foto de perfil.
- `isFavorite`: siempre `true` en este listado.
- `hasDonated`: indica si el seguidor ya donó al creador.

No se muestran publicaciones en el listado de favoritos.

## Respuesta esperada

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

## Endpoints recomendados

### POST `/api/favorites/:creatorId`

Marca un creador como favorito.

### DELETE `/api/favorites/:creatorId`

Quita un creador de favoritos.

### GET `/api/favorites`

Lista los creadores favoritos del seguidor autenticado.

## Estados de interfaz

La vista debe contemplar:

- Estado de carga.
- Estado vacío cuando el seguidor no tiene favoritos.
- Estado de error si falla la carga.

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


## Relación con donaciones

Favoritos y donaciones tienen propósitos distintos, pero se conectan en una regla:

- Se puede marcar favorito sin donar.
- Se puede donar sin haber marcado favorito antes.
- Al donar, el creador se agrega automáticamente a favoritos si no estaba.
- Si ya estaba en favoritos, no se crea duplicado.
- Favoritos no crea acceso permanente.
- Donaciones sí pueden crear acceso permanente.
- El feed no se basa únicamente en favoritos.

## Quitar favoritos con acceso permanente

El seguidor puede quitar de favoritos a un creador aunque ya haya donado.

Esto solo elimina el registro en `favorites`.

No elimina:
- `creator_access`
- donaciones
- historial
- publicaciones desbloqueadas
- publicaciones del feed asociadas al acceso permanente

Motivo:
- Favoritos sirve para acceso rápido.
- Donación/acceso permanente sirve para desbloquear publicaciones.
