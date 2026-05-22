# ERD - Modelo de Datos

## Entidades

### users

- id
- name
- email unique
- password_hash
- role: CREATOR | FOLLOWER
- created_at
- updated_at

### creator_profiles

- id
- user_id
- public_name unique
- bio
- profile_image_url
- profile_image_public_id
- banner_image_url
- banner_image_public_id
- created_at
- updated_at

Reglas:
- Se crea automáticamente cuando un usuario se registra como CREADOR.
- `public_name` inicia con el `name` del usuario.
- `public_name` debe ser único entre creadores.
- `bio` inicia vacío.
- Las imágenes inician como null.

### goals

- id
- creator_id unique
- title
- description
- created_at
- updated_at

Regla:
- Cada creador puede tener una sola meta.
- `creator_id` debe ser único en esta tabla.
- No se agregan campos como `status`, `target_flans` o `progress`, porque la meta requerida solo necesita título y descripción.

### posts

- id
- creator_id
- text
- image_url
- image_public_id
- created_at
- updated_at

Regla:
- `text` es obligatorio.
- `image_url` e `image_public_id` son opcionales.
- No se permiten publicaciones solo con imagen.

### donations

- id
- follower_id
- creator_id
- flan_quantity
- created_at

### creator_access

- id
- follower_id
- creator_id
- first_donation_id
- created_at

Reglas:
- Representa el acceso permanente de un seguidor a un creador.
- Debe existir una restricción única `unique(follower_id, creator_id)`.
- La primera donación crea el acceso.
- Las donaciones posteriores no duplican el acceso.

### comments

- id
- post_id
- follower_id
- creator_id
- content
- created_at
- updated_at

### favorites

- id
- follower_id
- creator_id
- created_at

## Relaciones

- User 1:1 CreatorProfile
- CreatorProfile 1:1 Goal
- CreatorProfile 1:N Post
- Follower/User 1:N Donation
- CreatorProfile 1:N Donation
- Follower/User N:M CreatorProfile mediante Favorite
- Follower/User N:M CreatorProfile mediante CreatorAccess
- Post 1:N Comment

Nota:
- `creator_access` representa acceso permanente al creador.
- No existe acceso por publicación ni acceso por meta.

## Reglas de eliminación

- `posts` tiene relación 1:N con `comments`.
- Al eliminar una publicación, se eliminan sus comentarios asociados.
- Regla recomendada: `ON DELETE CASCADE` desde `comments.post_id` hacia `posts.id`.
- Eliminar una publicación no elimina registros de `creator_access`.
- El acceso permanente está asociado al creador, no a publicaciones individuales.

## Estrategia de identificadores

Todas las tablas principales usan UUID como primary key.

Tablas:
- users
- creator_profiles
- goals
- posts
- donations
- creator_access
- comments
- favorites

Las claves foráneas también usan UUID.
