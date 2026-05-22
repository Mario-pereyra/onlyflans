# Pagination - Paginación de listados

## Objetivo

Evitar cargar demasiados registros en una sola respuesta y mantener una API consistente para listados grandes.

## Regla general

Los listados principales usarán paginación simple basada en:

- `page`
- `limit`

Ejemplo:

`GET /api/feed?page=1&limit=10`

## Parámetros

- `page`: número de página solicitada. Valor mínimo: `1`.
- `limit`: cantidad de elementos por página. Valor mínimo: `1`. Valor máximo recomendado: `50`.

## Respuesta estándar

Los endpoints paginados deben responder con:

- `items` o el nombre específico del recurso, por ejemplo `posts`, `creators`, `favorites` o `donations`.
- `page`
- `limit`
- `totalItems`
- `totalPages`

## Ejemplo de respuesta

```json
{
  "posts": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalItems": 0,
    "totalPages": 0
  }
}
```

## Endpoints que usarán paginación

- `GET /api/feed?page=1&limit=10`
- `GET /api/creators?publicName=ana&page=1&limit=10`
- `GET /api/favorites?page=1&limit=10`
- `GET /api/follower/donations?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD&creatorName=ana&page=1&limit=10`
- `GET /api/creator/income-report?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD&page=1&limit=10`

## Reglas

- Si `page` no se envía, se usará `1`.
- Si `limit` no se envía, se usará `10`.
- No se permitirá `limit` mayor a `50`.
- El ordenamiento se mantiene según cada endpoint:
  - Feed: publicaciones más recientes primero.
  - Historiales: donaciones más recientes primero.
  - Búsqueda de creadores: coincidencias por nombre público.
  - Favoritos: favoritos más recientes primero.
