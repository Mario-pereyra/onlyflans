# Goal - Meta de apoyo del creador

## Objetivo

Permitir que el creador defina una meta de apoyo para incentivar donaciones.

## Regla principal

Cada creador puede tener una sola meta de apoyo.

La meta es opcional.

## Campos

La meta contiene:

- `goalId`
- `title`
- `description`
- `createdAt`
- `updatedAt`

No contiene:

- Estado.
- Progreso.
- Cantidad objetivo de flanes.
- Monto objetivo.

## Creación o actualización

El creador puede crear o actualizar su meta.

Endpoint recomendado:

`PUT /api/creator/goal`

Body:

```json
{
  "title": "Nueva cámara",
  "description": "Quiero mejorar la calidad de mi contenido."
}
```

## Eliminación

El creador puede eliminar su meta.

Endpoint recomendado:

`DELETE /api/creator/goal`

Cuando se elimina la meta:

- El perfil público queda con `goal: null`.
- Las donaciones no se eliminan.
- Las publicaciones no se eliminan.
- El acceso permanente de seguidores no se elimina.
- Los reportes no se modifican.
- Los historiales no se modifican.

## Relación con donaciones

La meta solo sirve como incentivo visual/textual.

La meta no controla:
- Si se puede donar.
- Si se desbloquean publicaciones.
- Si existe acceso permanente.

## Perfil público sin meta

Si el creador no tiene meta, el perfil público se muestra igual con:

```json
{
  "goal": null
}
```

Mensaje sugerido:

```txt
Este creador aún no definió una meta de apoyo.
```

## Reglas de autorización

- Solo un usuario con rol CREADOR puede crear, editar o eliminar su meta.
- Un creador no puede modificar la meta de otro creador.
- Un seguidor no puede crear, editar ni eliminar la meta de un creador.
