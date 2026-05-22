# UUID Strategy - Identificadores del sistema

## Objetivo

Definir la estrategia de identificadores para las entidades principales de OnlyFlans.

## Decisión

Todas las tablas principales usarán UUID como identificador primario.

## Motivo

Usar UUID evita exponer identificadores secuenciales en rutas públicas y mejora la consistencia de la API.

Ejemplos de rutas:

```txt
GET /api/creators/:creatorId
GET /api/creator/posts/:postId
DELETE /api/creator/posts/:postId
```

## Tablas que usarán UUID

- `users.id`
- `creator_profiles.id`
- `goals.id`
- `posts.id`
- `donations.id`
- `creator_access.id`
- `comments.id`
- `favorites.id`

## Claves foráneas

Las claves foráneas también serán UUID.

Ejemplos:

- `creator_profiles.user_id`
- `goals.creator_id`
- `posts.creator_id`
- `donations.follower_id`
- `donations.creator_id`
- `creator_access.follower_id`
- `creator_access.creator_id`
- `comments.post_id`
- `comments.follower_id`
- `comments.creator_id`
- `favorites.follower_id`
- `favorites.creator_id`

## Sequelize

En Sequelize se usará:

```js
const { DataTypes } = require("sequelize");

id: {
  type: DataTypes.UUID,
  defaultValue: DataTypes.UUIDV4,
  primaryKey: true
}
```

## Validación de parámetros

Los parámetros de rutas que representen IDs deben validarse como UUID.

Ejemplo con Zod:

```js
const idParamSchema = z.object({
  creatorId: z.string().uuid()
});
```

## Reglas

- No se usarán IDs autoincrementales para entidades principales.
- Los IDs son técnicos y solo se exponen cuando el frontend los necesita para navegar o ejecutar acciones.
- En reportes de usuario no se muestran IDs técnicos si no aportan valor.
