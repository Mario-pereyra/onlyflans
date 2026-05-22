# Donations - Donaciones en flanes

## Objetivo

Permitir que los seguidores apoyen a creadores mediante donaciones simbólicas llamadas flanes.

## Regla económica

- 1 flan equivale a Bs. 10.
- El seguidor puede donar uno o varios flanes.
- La cantidad mínima es 1 flan.
- El pago es simulado.
- En base de datos se registra la cantidad de flanes.
- El equivalente en bolivianos se calcula para mostrarlo en la interfaz.

## Donaciones repetidas

Un seguidor puede donar varias veces al mismo creador.

Reglas:

- La primera donación crea el registro de acceso permanente en `creator_access`.
- Las siguientes donaciones se registran en `donations`.
- Las siguientes donaciones no duplican `creator_access`.
- Todas las donaciones cuentan para el reporte del creador.
- Todas las donaciones cuentan para el historial del seguidor.

## Desbloqueo de acceso

Cuando un seguidor dona al menos 1 flan a un creador:

- Obtiene acceso permanente a las publicaciones del creador.
- Puede ver publicaciones existentes y futuras.
- El acceso aplica al creador completo.
- El acceso no depende de una meta.
- El acceso no depende de una publicación específica.

## Flujo de donación

1. El seguidor entra al perfil del creador.
2. Selecciona la cantidad de flanes.
3. El sistema muestra el equivalente en Bs.
4. El seguidor confirma la donación.
5. El sistema registra la donación.
6. Si no existía acceso previo, crea `creator_access`.
7. El sistema desbloquea publicaciones del creador.

## Endpoint recomendado

`POST /api/donations`

Rol requerido: `FOLLOWER`

Body:

```json
{
  "creatorId": "creator-profile-id",
  "flanQuantity": 3
}
```

Respuesta sugerida en primera donación:

```json
{
  "message": "Donación realizada correctamente",
  "donation": {
    "creatorName": "Ana Creativa",
    "flanQuantity": 3,
    "equivalentBs": 30,
    "createdAt": "2026-05-25T10:00:00.000Z"
  },
  "accessGranted": true,
  "addedToFavorites": true
}
```

Respuesta sugerida en donación posterior:

```json
{
  "message": "Donación realizada correctamente",
  "donation": {
    "creatorName": "Ana Creativa",
    "flanQuantity": 2,
    "equivalentBs": 20,
    "createdAt": "2026-05-26T10:00:00.000Z"
  },
  "accessGranted": false,
  "addedToFavorites": false
}
```

## Reglas de autorización

- Solo usuarios con rol `FOLLOWER` pueden donar.
- Un creador no puede donar.
- Un seguidor no puede donar a un usuario que no tenga perfil de creador.
- No se aceptan donaciones de 0 flanes ni valores negativos.

## Relación con favoritos

Cuando un seguidor dona a un creador, el sistema agrega automáticamente ese creador a favoritos si todavía no estaba agregado.

Reglas:
- Se puede donar sin haber marcado favorito antes.
- La donación crea o conserva el favorito.
- Si el favorito ya existía, no se duplica.
- La donación puede crear acceso permanente.
- Marcar favorito por sí solo no crea acceso permanente.
