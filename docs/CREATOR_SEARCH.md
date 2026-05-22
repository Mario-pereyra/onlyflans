# Creator Search - Búsqueda de creadores

## Objetivo

Permitir que un seguidor busque creadores por nombre público y pueda entrar a su perfil.

## Regla de búsqueda

La búsqueda se realizará únicamente por `publicName`.

No se buscará por:
- Biografía.
- Email.
- Descripción.
- Meta.
- Posts.

## Filtro

El endpoint recibirá:

- `publicName`: texto ingresado por el seguidor.

La búsqueda puede ser parcial e insensible a mayúsculas/minúsculas.

Ejemplos:
- Buscar `ana` puede encontrar `Ana Creativa`.
- Buscar `FLAN` puede encontrar `El Flanero`.

## Datos visibles por resultado

Cada resultado debe mostrar:

- `creatorId`: identificador necesario para navegar al perfil.
- `publicName`: nombre público del creador.
- `bio`: biografía o descripción breve.
- `profileImageUrl`: foto de perfil.
- `bannerImageUrl`: banner.
- `isFavorite`: indica si el seguidor ya marcó al creador como favorito.
- `hasDonated`: indica si el seguidor ya donó al creador.

## Endpoint recomendado

`GET /api/creators?publicName=texto`

Rol recomendado: `FOLLOWER`

## Respuesta esperada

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

## Estados de interfaz

La vista debe contemplar:

- Estado inicial antes de buscar.
- Estado de carga.
- Estado vacío si no hay resultados.
- Estado de error si falla la búsqueda.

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


## Nombre público único

La búsqueda se realiza únicamente por `publicName`.

Como `publicName` es único, cada nombre público identifica a un solo creador.

La búsqueda puede devolver varios resultados cuando la coincidencia es parcial, pero no pueden existir dos creadores con el mismo nombre público exacto.
