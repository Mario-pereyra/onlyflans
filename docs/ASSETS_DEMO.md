# Assets demo incorporados

## Objetivo

El proyecto incluye imágenes locales para que los seeders funcionen sin depender de servicios externos ni URLs de terceros.

## Ubicación

```txt
backend/public/demo/
```

El backend expone esos archivos por:

```txt
/static/demo/...
```

## Asignación usada por seeders

### Ana Creativa

```txt
Perfil: backend/public/demo/profiles/ana-creativa-profile.png
Banner: backend/public/demo/banners/ana-creativa-banner.png
Post: backend/public/demo/posts/ana-creativa-post-1.png
```

Uso:

- Foto de perfil del creador.
- Banner público del perfil.
- Imagen de una publicación desbloqueable por donación.

### Bruno Sonoro

```txt
Perfil: backend/public/demo/profiles/bruno-sonoro-profile.png
Banner: backend/public/demo/banners/bruno-sonoro-banner.png
Post 1: backend/public/demo/posts/bruno-sonoro-post-1.png
Post 2: backend/public/demo/posts/bruno-sonoro-post-2-flan.png
```

Uso:

- Foto de perfil del creador.
- Banner público del perfil.
- Dos imágenes de publicaciones desbloqueables por donación.

### Retratos de referencia

```txt
backend/public/demo/reference/follower-avatar-female.png
backend/public/demo/reference/follower-avatar-male.png
```

Estos archivos quedan como referencia visual para una extensión futura de perfil de seguidores. No se cargan en seeders porque el alcance funcional actual no define foto de perfil para seguidores.

## Relación con Cloudinary

Los assets demo son estáticos y versionados en el repositorio. Para imágenes subidas por usuarios durante el uso de la aplicación:

- Si Cloudinary está configurado, se suben a Cloudinary.
- Si Cloudinary no está configurado, se guardan en `backend/public/uploads` y se sirven por `/static/uploads`.
