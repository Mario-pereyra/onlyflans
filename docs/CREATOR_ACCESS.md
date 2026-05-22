# Creator Access - Acceso permanente al creador

## Objetivo

Definir cómo se desbloquean las publicaciones de un creador después de una donación.

## Regla principal

El acceso se concede al creador completo, no a una meta, apartado o publicación específica.

Cuando un seguidor dona al menos 1 flan a un creador, el sistema crea o conserva un registro de acceso permanente:

`creator_access(follower_id, creator_id)`

## Qué permite el acceso

El acceso permite que el seguidor vea:

- Publicaciones existentes del creador.
- Publicaciones futuras del creador.

## Qué no representa el acceso

El acceso no está asociado a:

- Una meta específica.
- Una publicación específica.
- Una donación específica como único punto de acceso.
- Un período de tiempo.

## Eliminación de publicaciones

Si el creador elimina una publicación:

- Esa publicación deja de mostrarse para todos.
- El seguidor conserva acceso a las demás publicaciones del creador.
- El seguidor también podrá ver publicaciones futuras del creador.

## Relación con la meta

La meta solo sirve como texto de incentivo para donar.

La meta no controla el acceso a publicaciones.

## Relación con favoritos

Marcar favorito no crea acceso.

Solo donar crea acceso permanente.

Al donar:
- Se crea `creator_access` si no existía.
- Se crea `favorite` si no existía.
- No se duplican registros si ya existían.

Casos permitidos:
- Favorito sin donación: permite acceso rápido al perfil, pero no desbloquea publicaciones.
- Donación sin favorito previo: desbloquea publicaciones y agrega a favoritos automáticamente.
- Favorito con donación: permite acceso rápido y publicaciones desbloqueadas.

## Modelo de datos

### creator_access

- id
- follower_id
- creator_id
- first_donation_id
- created_at

Restricción recomendada:

- unique(follower_id, creator_id)


## Meta no requerida

El creador puede recibir donaciones aunque no tenga meta definida.

La ausencia de meta no impide:
- Ver el perfil público.
- Donar flanes.
- Crear acceso permanente.
- Ver publicaciones desbloqueadas.


## Eliminación de meta

Eliminar la meta del creador no afecta el acceso permanente.

El seguidor conserva acceso a las publicaciones del creador si ya donó al menos 1 flan.


## Donaciones repetidas

Un seguidor puede donar varias veces al mismo creador.

La primera donación crea `creator_access`.

Las donaciones posteriores:
- No crean otro `creator_access`.
- Se registran en `donations`.
- Suman a reportes e historiales.

Restricción recomendada:

`unique(follower_id, creator_id)`

## Quitar de favoritos

Quitar un creador de favoritos no elimina el acceso permanente.

El acceso permanente se conserva mientras exista `creator_access`.

Por lo tanto:
- El creador desaparece del listado de favoritos.
- Sus publicaciones siguen visibles en el feed si el seguidor ya donó.
- Su perfil sigue mostrando `hasDonated: true`.
- Sus publicaciones siguen desbloqueadas.
