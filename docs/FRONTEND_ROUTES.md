# Frontend Routes - Rutas protegidas por rol

## Objetivo

Definir la estructura de rutas del frontend React y cómo se restringen según el rol del usuario.

## Decisión

El frontend tendrá rutas separadas por rol:

- Rutas públicas.
- Rutas de creador.
- Rutas de seguidor.

Si un usuario intenta acceder a una ruta que no corresponde a su rol, el sistema lo redirige a su sección correspondiente.

## Rutas públicas

```txt
/
 /login
 /register
```

Rutas públicas disponibles para usuarios no autenticados.

## Rutas de creador

```txt
/creator/dashboard
/creator/profile
/creator/posts
/creator/goal
/creator/report
```

Acceso permitido únicamente para usuarios con rol:

```txt
CREATOR
```

## Rutas de seguidor

```txt
/follower/search
/follower/creators/:creatorId
/follower/favorites
/follower/feed
/follower/donations
```

Acceso permitido únicamente para usuarios con rol:

```txt
FOLLOWER
```

## Redirecciones por rol

Después del login:

- Si `role = CREATOR`, redirigir a `/creator/dashboard`.
- Si `role = FOLLOWER`, redirigir a `/follower/feed`.

Si un creador intenta entrar a una ruta de seguidor:

```txt
Redirigir a /creator/dashboard
```

Si un seguidor intenta entrar a una ruta de creador:

```txt
Redirigir a /follower/feed
```

Si un usuario no autenticado intenta entrar a una ruta protegida:

```txt
Redirigir a /login
```

## Componentes recomendados

```txt
ProtectedRoute
RoleRoute
AuthLayout
CreatorLayout
FollowerLayout
```

## Reglas

- El frontend protege la navegación visual.
- El backend sigue siendo la fuente real de autorización.
- Aunque el frontend oculte rutas, la API debe validar JWT y rol en cada endpoint protegido.
- No se debe confiar solo en React para seguridad.

## Ejemplo de estructura

```txt
frontend/src/
├── routes/
│   ├── AppRouter.jsx
│   ├── ProtectedRoute.jsx
│   └── RoleRoute.jsx
├── layouts/
│   ├── AuthLayout.jsx
│   ├── CreatorLayout.jsx
│   └── FollowerLayout.jsx
├── pages/
│   ├── auth/
│   │   ├── LoginPage.jsx
│   │   └── RegisterPage.jsx
│   ├── creator/
│   │   ├── CreatorDashboardPage.jsx
│   │   ├── CreatorProfilePage.jsx
│   │   ├── CreatorPostsPage.jsx
│   │   ├── CreatorGoalPage.jsx
│   │   └── CreatorReportPage.jsx
│   └── follower/
│       ├── SearchCreatorsPage.jsx
│       ├── CreatorPublicProfilePage.jsx
│       ├── FavoritesPage.jsx
│       ├── FeedPage.jsx
│       └── DonationHistoryPage.jsx
```
