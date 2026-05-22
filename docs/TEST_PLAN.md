# Test Plan - OnlyFlans

## Auth

- Registro exitoso de creador.
- Registro exitoso de seguidor.
- Error por email duplicado.
- Error por rol inválido.
- Login correcto.
- Login incorrecto.

## Roles

- Creador no puede donar.
- Seguidor no puede crear posts.
- Usuario sin token no accede a rutas protegidas.

## Perfil de creador

- Crear perfil.
- Editar nombre público.
- Editar biografía.
- Subir foto.
- Subir banner.

## Meta

- Crear o editar la meta.
- Editar meta propia.
- Eliminar meta propia.
- Rechazar edición de meta ajena.

## Donaciones

- Donar 1 flan.
- Donar varios flanes.
- Rechazar 0 flanes.
- Mostrar equivalente en Bs.
- Crear acceso permanente después de donar.

## Publicaciones

- Creador crea post solo texto.
- Creador crea post con imagen.
- Seguidor sin donación no ve posts.
- Seguidor con donación ve posts.

## Comentarios

- Seguidor con acceso comenta.
- Seguidor sin acceso no comenta.
- Creador ve comentarios de sus posts.
- Otros seguidores no ven comentarios.

## Feed

- Feed muestra posts de creadores donados.
- Feed ordena por fecha descendente.
- Favoritos no desbloquean feed.

## Reportes

- Creador filtra ingresos por fecha.
- Seguidor filtra historial por fecha y creador.

## Seeders

- Ejecutar seeders correctamente.
- Verificar que existan 2 creadores.
- Verificar que existan 2 seguidores.
- Verificar que cada creador tenga una meta.
- Verificar que cada creador tenga publicaciones.
- Verificar que existan donaciones.
- Verificar que las donaciones hayan creado `creator_access`.
- Verificar que las donaciones hayan agregado favoritos cuando corresponde.
- Verificar que existan comentarios visibles solo para el creador.
- Verificar que los datos permitan probar feed, favoritos, reportes e historiales.

## README e instalación

- Verificar que README incluya instalación local.
- Verificar que README incluya variables `.env`.
- Verificar que README incluya comandos backend.
- Verificar que README incluya comandos frontend.
- Verificar que README incluya migraciones Sequelize.
- Verificar que README incluya seeders.
- Verificar que README incluya deploy en Render.
- Verificar que README incluya deploy en Netlify.
- Verificar que README incluya conexión NeonDB.
- Verificar que README incluya Cloudinary.
