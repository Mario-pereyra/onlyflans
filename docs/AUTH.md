# Auth - Registro, login y logout

## Objetivo

Permitir que los usuarios se registren, inicien sesión y cierren sesión en OnlyFlans.

El sistema tendrá dos roles:

- `CREATOR`
- `FOLLOWER`

Cada cuenta tendrá un único rol y ese rol no será editable después del registro.

## Registro

Endpoint:

`POST /api/auth/register`

Campos:

- `name`: nombre del usuario.
- `email`: correo electrónico único.
- `password`: contraseña.
- `role`: `CREATOR` o `FOLLOWER`.

## Reglas de registro

- `name` es obligatorio.
- `email` es obligatorio y debe tener formato válido.
- `email` debe ser único.
- `password` es obligatorio.
- `password` debe tener mínimo 8 caracteres.
- `role` es obligatorio.
- `role` solo puede ser `CREATOR` o `FOLLOWER`.
- El rol no puede modificarse después del registro.
- Una cuenta de email solo puede estar asociada a un rol.
- Si una persona quiere actuar como creador y seguidor, debe crear dos cuentas con correos diferentes.

## Respuesta esperada de registro exitoso

```json
{
  "message": "Usuario registrado correctamente",
  "user": {
    "id": "user-id",
    "name": "Mario",
    "email": "mario@example.com",
    "role": "CREATOR"
  }
}
```

## Login

Endpoint:

`POST /api/auth/login`

Campos:

- `email`
- `password`

## Reglas de login

- Si las credenciales son válidas, el sistema devuelve un JWT.
- Si las credenciales son inválidas, el sistema devuelve error.
- El JWT debe incluir el identificador del usuario y el rol.
- Las rutas protegidas validan el JWT antes de ejecutar la acción.

## Respuesta esperada de login exitoso

```json
{
  "message": "Inicio de sesión correcto",
  "token": "jwt-token",
  "user": {
    "id": "user-id",
    "name": "Mario",
    "email": "mario@example.com",
    "role": "FOLLOWER"
  }
}
```

## Logout

Endpoint:

`POST /api/auth/logout`

Como el sistema usa JWT, el logout se manejará principalmente desde el frontend eliminando el token guardado.

El backend puede responder confirmando el cierre de sesión, pero no necesita invalidar sesión en base de datos para esta versión.

## Payload recomendado del JWT

```json
{
  "sub": "user-id",
  "role": "CREATOR",
  "email": "mario@example.com"
}
```

## Seguridad

- La contraseña nunca se guarda en texto plano.
- La contraseña se guarda hasheada.
- El JWT se firma con `JWT_SECRET`.
- Las rutas protegidas requieren `Authorization: Bearer <token>`.
