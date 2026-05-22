# Permissions CRUD - Permisos de edición y eliminación

## Objetivo

Definir qué recursos puede crear, editar y eliminar cada rol dentro de OnlyFlans.

## Creador

### Puede crear

- Perfil público propio.
- Meta propia.
- Publicaciones propias.

### Puede editar

- Nombre público.
- Biografía.
- Foto de perfil.
- Banner.
- Meta propia.
- Publicaciones propias.

### Puede eliminar

- Meta propia.
- Publicaciones propias.

### No puede

- Donar flanes.
- Marcar favoritos.
- Acceder al historial de donaciones de seguidores.
- Editar o eliminar donaciones.
- Editar o eliminar comentarios recibidos.
- Editar o eliminar contenido de otros creadores.

## Seguidor

### Puede crear

- Donaciones.
- Comentarios en publicaciones desbloqueadas.
- Favoritos propios.

### Puede editar

- No se contempla edición de recursos propios para el alcance del práctico.

### Puede eliminar

- Favoritos propios.

### No puede

- Crear perfil de creador.
- Crear meta.
- Crear publicaciones.
- Acceder al dashboard del creador.
- Acceder al reporte de ingresos del creador.
- Editar o eliminar donaciones.
- Editar o eliminar comentarios.
- Editar o eliminar recursos de otros usuarios.

## Donaciones

Las donaciones no se editan ni eliminan desde la interfaz.

Motivo:
- Representan un evento histórico del sistema.
- Se usan para reportes e historiales.
- Una donación exitosa puede desbloquear acceso permanente a publicaciones.

## Comentarios

Los comentarios no se editan ni eliminan desde la interfaz para mantener el alcance simple.

Reglas:
- El seguidor puede crear comentarios si ya donó al creador.
- El creador puede ver comentarios recibidos.
- Otros seguidores no pueden ver comentarios ajenos.
- El creador no elimina comentarios desde esta versión.

## Tabla resumen

| Recurso | Creador | Seguidor |
|---|---|---|
| Perfil de creador | Crear/editar propio | No |
| Foto y banner | Editar propio | No |
| Meta | Crear/editar/eliminar propia | No |
| Publicaciones | Crear/editar/eliminar propias | No |
| Donaciones | Ver recibidas en reporte | Crear propias |
| Comentarios | Ver recibidos | Crear en posts desbloqueados |
| Favoritos | No | Crear/eliminar propios |
| Feed | No | Ver publicaciones desbloqueadas |


## Eliminación en cascada de publicaciones

Cuando el creador elimina una publicación propia, el sistema elimina también los comentarios asociados a esa publicación.

Esto no afecta el acceso permanente de los seguidores al creador.
