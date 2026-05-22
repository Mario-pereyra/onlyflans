# Creator Income Report - Reporte de ingresos del creador

## Objetivo

Permitir que el creador consulte su historial de donaciones recibidas dentro de un rango de fechas y vea el total de flanes recibidos.

La interfaz debe mostrar información relevante para el creador, no identificadores técnicos internos.

## Filtros

El reporte debe aceptar:

- `startDate`: fecha de inicio.
- `endDate`: fecha final.

Ambas fechas son obligatorias para filtrar el reporte.

## Datos visibles por cada donación

Cada fila del historial de donaciones debe mostrar:

- `followerName`: nombre del seguidor que donó.
- `flanQuantity`: cantidad de flanes donados.
- `equivalentBs`: equivalente calculado en bolivianos.
- `createdAt`: fecha y hora de la donación.

No se mostrará `donationId` en la interfaz del creador porque es un dato técnico interno.

## Resumen del reporte

El reporte debe mostrar:

- `startDate`: fecha inicial usada en el filtro.
- `endDate`: fecha final usada en el filtro.
- `totalFlans`: suma total de flanes recibidos en el rango.
- `totalBs`: equivalente en bolivianos calculado como `totalFlans * 10`.
- `donationsCount`: cantidad de donaciones encontradas.

## Regla económica

- 1 flan equivale a Bs. 10.
- En base de datos se registra la cantidad de flanes.
- El equivalente en bolivianos se calcula al mostrar el reporte.

## Endpoint recomendado

`GET /api/creator/income-report?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD`

Rol requerido: `CREATOR`

## Respuesta esperada

```json
{
  "filters": {
    "startDate": "2026-05-01",
    "endDate": "2026-05-31"
  },
  "summary": {
    "totalFlans": 18,
    "totalBs": 180,
    "donationsCount": 3
  },
  "donations": [
    {
      "followerName": "Nombre del seguidor",
      "flanQuantity": 5,
      "equivalentBs": 50,
      "createdAt": "2026-05-25T14:30:00.000Z"
    }
  ]
}
```

## Estados de interfaz

La vista debe contemplar:

- Estado de carga.
- Estado vacío cuando no existen donaciones en el rango.
- Estado de error si las fechas son inválidas.
- Estado de error si falla la carga del reporte.

## Reglas de autorización

- Solo usuarios con rol CREADOR pueden consultar este reporte.
- El creador solo puede ver donaciones recibidas por él.
- Un creador no puede ver ingresos de otro creador.
- Un seguidor no puede acceder a este reporte.

## Nota técnica

Aunque la tabla `donations` tenga un identificador interno, ese identificador no forma parte de los datos visibles del reporte.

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

