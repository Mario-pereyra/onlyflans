# Follower Donation History - Historial de donaciones del seguidor

## Objetivo

Permitir que el seguidor consulte las donaciones que realizó, filtrando por fecha de inicio, fecha final y nombre del creador.

La interfaz debe mostrar información relevante para el seguidor, no identificadores técnicos internos.

## Filtros

El historial debe aceptar:

- `startDate`: fecha de inicio.
- `endDate`: fecha final.
- `creatorName`: nombre del creador.

Los filtros de fecha y creador permiten buscar donaciones específicas dentro del historial del seguidor autenticado.

## Datos visibles por cada donación

Cada fila del historial debe mostrar:

- `creatorName`: nombre público del creador al que se donó.
- `flanQuantity`: cantidad de flanes donados.
- `equivalentBs`: equivalente calculado en bolivianos.
- `createdAt`: fecha y hora de la donación.

No se mostrará `donationId` en la interfaz del seguidor porque es un dato técnico interno.

## Resumen del historial

El historial debe mostrar:

- `totalFlansDonated`: suma total de flanes donados según los filtros.
- `totalBsDonated`: equivalente en bolivianos calculado como `totalFlansDonated * 10`.
- `donationsCount`: cantidad de donaciones encontradas.

## Regla económica

- 1 flan equivale a Bs. 10.
- En base de datos se registra la cantidad de flanes.
- El equivalente en bolivianos se calcula al mostrar el historial.

## Endpoint recomendado

`GET /api/follower/donations?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD&creatorName=texto`

Rol requerido: `FOLLOWER`

## Respuesta esperada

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

## Estados de interfaz

La vista debe contemplar:

- Estado de carga.
- Estado vacío cuando no existen donaciones con los filtros usados.
- Estado de error si las fechas son inválidas.
- Estado de error si falla la carga del historial.

## Reglas de autorización

- Solo usuarios con rol SEGUIDOR pueden consultar este historial.
- El seguidor solo puede ver sus propias donaciones.
- Un seguidor no puede ver donaciones de otro seguidor.
- Un creador no puede acceder a este historial.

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

