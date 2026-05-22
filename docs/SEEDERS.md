# Seeders - Datos de prueba para demo

## Objetivo

Agregar datos de prueba para poder demostrar rápidamente las funcionalidades principales de OnlyFlans sin tener que crear todos los datos manualmente durante la presentación.

Los seeders son datos de desarrollo/demo, no datos reales de producción.

## Datos mínimos recomendados

### Usuarios creadores

Crear 2 usuarios con rol `CREATOR`.

Cada creador debe tener:

- Cuenta en `users`.
- Perfil en `creator_profiles`.
- Una meta de apoyo.
- Foto de perfil de prueba.
- Banner de prueba.
- 3 publicaciones.

Implementado en el proyecto:

```txt
Creador 1:
- name: Ana Creativa
- email: ana.creator@example.com
- role: CREATOR
- publicName: Ana Creativa
- goal: "Mejorar mi estudio creativo"
- assets: perfil + banner + 1 post con imagen

Creador 2:
- name: Bruno Sonoro
- email: bruno.creator@example.com
- role: CREATOR
- publicName: Bruno Sonoro
- goal: "Grabar un EP en casa"
- assets: perfil + banner + 2 posts con imagen
```

### Origen de imágenes demo

Las imágenes ya no dependen de Unsplash ni de URLs externas.

Se incluyen dentro del repositorio en:

```txt
backend/public/demo/
```

Rutas principales:

```txt
backend/public/demo/profiles/ana-creativa-profile.png
backend/public/demo/banners/ana-creativa-banner.png
backend/public/demo/posts/ana-creativa-post-1.png
backend/public/demo/profiles/bruno-sonoro-profile.png
backend/public/demo/banners/bruno-sonoro-banner.png
backend/public/demo/posts/bruno-sonoro-post-1.png
backend/public/demo/posts/bruno-sonoro-post-2-flan.png
```

El backend las expone como archivos estáticos mediante:

```txt
/static/demo/...
```

Por eso el seeder construye URLs completas usando `SERVER_URL`.

### Usuarios seguidores

Crear 2 usuarios con rol `FOLLOWER`.

Implementado:

```txt
Seguidor 1:
- name: Carla Fan
- email: carla.follower@example.com
- role: FOLLOWER

Seguidor 2:
- name: Diego Apoya
- email: diego.follower@example.com
- role: FOLLOWER
```

### Publicaciones

Crear 3 publicaciones por creador.

Cada publicación debe tener:

- `creator_id`
- `text`
- `image_url`, opcional
- `image_public_id`, opcional
- `created_at`

Debe haber al menos:

- Una publicación solo texto.
- Una publicación con texto + imagen.

No se crean publicaciones solo con imagen.

### Donaciones

Crear algunas donaciones para probar:

- Historial de donaciones del seguidor.
- Reporte de ingresos del creador.
- Desbloqueo de publicaciones.
- Feed del seguidor.

Implementado:

```txt
Carla dona 3 flanes a Ana.
Carla dona 1 flan a Bruno.
Diego dona 5 flanes a Bruno.
```

Cada donación debe crear o respetar:

- Registro en `donations`.
- Registro único en `creator_access`.
- Registro en `favorites` si no existía.

### Comentarios

Crear comentarios en publicaciones desbloqueadas.

Implementado:

```txt
Carla comenta una publicación de Ana.
Diego comenta una publicación de Bruno.
```

Los comentarios solo deben ser visibles para el creador dueño de la publicación.

### Favoritos

Crear favoritos para probar:

- Favoritos creados manualmente.
- Favoritos creados automáticamente por donación.

Implementado:

```txt
Carla tiene a Ana en favoritos por donación.
Carla tiene a Bruno en favoritos por donación.
Diego marca manualmente a Ana como favorito sin donar.
```

## Qué funcionalidades permite demostrar

Con estos datos se puede demostrar:

- Login como creador.
- Login como seguidor.
- Búsqueda de creadores por nombre público.
- Perfil bloqueado antes de donar.
- Perfil desbloqueado después de donar.
- Favoritos.
- Feed.
- Historial de donaciones del seguidor.
- Reporte de ingresos del creador.
- Dashboard del creador con publicaciones y comentarios.
- Restricciones por rol.

## Reglas de seguridad para seeders

- Usar contraseñas de prueba.
- No usar correos reales.
- No subir datos sensibles.
- No usar seeders en producción real.

## Contraseña usada

Para todos los usuarios de demo:

```txt
Password123!
```

La contraseña debe guardarse hasheada, igual que en registros reales.

## Comando sugerido

```bash
npm run seed
```

## Ubicación

```txt
backend/seeders/
```
