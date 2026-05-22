# Validation Rules - Reglas de validación

## Objetivo

Definir límites y reglas de validación para los datos principales del sistema.

El backend usará Zod para validar entradas antes de ejecutar lógica de negocio.

## Límites confirmados

### Publicaciones

Campo:

- `text`

Reglas:

- Obligatorio.
- Mínimo: 1 carácter.
- Máximo: 2000 caracteres.
- La imagen es opcional.
- No se permite publicación solo con imagen.

### Comentarios

Campo:

- `content`

Reglas:

- Obligatorio.
- Mínimo: 1 carácter.
- Máximo: 500 caracteres.

### Meta de apoyo

Campos:

- `title`
- `description`

Reglas:

- `title`: mínimo 3 caracteres, máximo 100.
- `description`: mínimo 10 caracteres, máximo 500.

### Biografía del creador

Campo:

- `bio`

Reglas:

- Opcional.
- Máximo: 500 caracteres.

### Nombre público del creador

Campo:

- `publicName`

Reglas:

- Obligatorio.
- Mínimo: 2 caracteres.
- Máximo: 100 caracteres.
- Debe ser único entre creadores.

Nota:
- Zod valida longitud/formato.
- La unicidad se valida consultando la base de datos y con restricción única.

### Registro

Campos:

- `name`
- `email`
- `password`
- `role`

Reglas:

- `name`: mínimo 2 caracteres, máximo 100.
- `email`: formato válido, máximo 150.
- `password`: mínimo 8 caracteres, máximo 100.
- `role`: `CREATOR` o `FOLLOWER`.

### Donación

Campo:

- `flanQuantity`

Reglas:

- Obligatorio.
- Entero.
- Mínimo: 1.

## Estados de error recomendados

Si falla validación:

```json
{
  "message": "Datos inválidos",
  "errors": {}
}
```

Código HTTP recomendado:

`400 Bad Request`

## Validación de UUID

Los parámetros de ruta que representen IDs deben validarse como UUID.

Ejemplos:
- `creatorId`
- `postId`
- `goalId`
- `commentId`

Si el ID no tiene formato UUID, la API responde con error 400.

Respuesta sugerida:

```json
{
  "message": "ID inválido"
}
```
