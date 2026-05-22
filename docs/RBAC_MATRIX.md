# RBAC Matrix

| Funcionalidad | Creador | Seguidor | No autenticado |
|---|---:|---:|---:|
| Registrarse | Sí | Sí | Sí |
| Login | Sí | Sí | Sí |
| Crear perfil público | Sí | No | No |
| Editar nombre público | Sí | No | No |
| Editar biografía | Sí | No | No |
| Subir foto y banner | Sí | No | No |
| Crear/editar meta | Sí | No | No |
| Crear posts | Sí | No | No |
| Ver reporte de ingresos | Sí | No | No |
| Buscar creadores | No | Sí | No |
| Ver perfil público de creador | No | Sí | Opcional |
| Donar flanes | No | Sí | No |
| Comentar publicaciones | No | Sí | No |
| Marcar favoritos | No | Sí | No |
| Ver feed | No | Sí | No |
| Ver historial de donaciones | No | Sí | No |

## CRUD por rol

| Recurso | Creador | Seguidor |
|---|---|---|
| Perfil propio de creador | Crear/editar | No |
| Nombre público | Editar propio | No |
| Biografía | Editar propia | No |
| Foto y banner | Editar propios | No |
| Meta | Crear/editar/eliminar propia | No |
| Publicaciones | Crear/editar/eliminar propias | No |
| Donaciones | Ver recibidas en reporte | Crear propias |
| Comentarios | Ver recibidos | Crear en publicaciones desbloqueadas |
| Favoritos | No | Crear/eliminar propios |
| Feed | No | Ver |

## Auth

| Acción | Creador | Seguidor | No autenticado |
|---|---:|---:|---:|
| Registrarse | Sí | Sí | Sí |
| Iniciar sesión | Sí | Sí | Sí |
| Cerrar sesión | Sí | Sí | No |
| Cambiar rol | No | No | No |

## Rutas frontend

| Ruta | Creador | Seguidor | No autenticado |
|---|---:|---:|---:|
| `/login` | Sí | Sí | Sí |
| `/register` | Sí | Sí | Sí |
| `/creator/dashboard` | Sí | No | No |
| `/creator/profile` | Sí | No | No |
| `/creator/posts` | Sí | No | No |
| `/creator/goal` | Sí | No | No |
| `/creator/report` | Sí | No | No |
| `/follower/search` | No | Sí | No |
| `/follower/creators/:creatorId` | No | Sí | No |
| `/follower/favorites` | No | Sí | No |
| `/follower/feed` | No | Sí | No |
| `/follower/donations` | No | Sí | No |
