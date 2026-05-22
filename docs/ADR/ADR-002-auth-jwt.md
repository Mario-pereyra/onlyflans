# ADR 002 - Autenticación con JWT

## Estado

Aceptado

## Decisión

El sistema usará JWT para autenticar usuarios y autorizar rutas por rol.

## Motivo

El frontend React consume una API REST separada, por lo que JWT permite enviar credenciales en cada request protegida mediante `Authorization: Bearer <token>`.
