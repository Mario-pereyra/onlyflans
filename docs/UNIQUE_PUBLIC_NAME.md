# Unique Public Name - Nombre público único

## Objetivo

Evitar ambigüedad en la búsqueda de creadores y en la navegación hacia perfiles públicos.

## Regla principal

El campo `publicName` del perfil de creador debe ser único.

No pueden existir dos creadores con el mismo nombre público.

## Motivo

La búsqueda de creadores se realizará únicamente por nombre público. Si el nombre público no fuera único, podrían aparecer resultados ambiguos o confusos para el seguidor.

## Creación automática del perfil

Cuando un usuario se registra como `CREATOR`, el sistema crea automáticamente un perfil con:

```txt
publicName = users.name
```

Antes de crear el perfil, el backend debe verificar que ese `publicName` no esté usado por otro creador.

Si ya existe, el sistema debe rechazar el registro o pedir al usuario un nombre distinto.

## Edición del nombre público

Cuando un creador edita su `publicName`, el backend debe validar:

- Que el nuevo nombre no esté vacío.
- Que tenga entre 2 y 100 caracteres.
- Que no esté usado por otro creador.

## Error recomendado

Si el nombre público ya está en uso:

Código HTTP:

`409 Conflict`

Respuesta:

```json
{
  "message": "El nombre público ya está en uso"
}
```

## Base de datos

La tabla `creator_profiles` debe tener una restricción única sobre:

```txt
public_name
```

## Reglas de autorización

- Solo el creador dueño puede editar su nombre público.
- Un creador no puede tomar un nombre público ya usado.
- Un seguidor no puede editar nombres públicos.
