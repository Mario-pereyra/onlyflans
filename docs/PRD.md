# PRD - OnlyFlans

## Objetivo

Crear una aplicación web donde los creadores puedan publicar contenido y recibir apoyo económico simbólico mediante "flanes", y donde los seguidores puedan descubrir creadores, donar flanes, guardar favoritos y acceder a publicaciones desbloqueadas.

## Alcance

Se implementará todo lo especificado en el práctico:

- Registro, login y logout.
- Roles: creador y seguidor.
- Perfil público de creador.
- Subida de foto de perfil y banner mediante Cloudinary o almacenamiento local de desarrollo/demo.
- Publicaciones con texto e imagen opcional.
- Una meta de apoyo por creador.
- Donaciones simbólicas en flanes.
- Comentarios privados visibles solo para creadores.
- Favoritos.
- Feed de publicaciones de creadores a los que el seguidor ya donó.
- Historial de donaciones con filtros.
- Reporte de ingresos del creador con filtros.

## Reglas principales ya decididas

- El usuario elige un único rol al registrarse: CREADOR o SEGUIDOR.
- El rol no es editable.
- Un correo electrónico solo puede estar asociado a una cuenta y un rol.
- Para actuar como creador y seguidor, una persona debe crear dos cuentas con correos distintos.
- La autenticación usará JWT.
- 1 flan equivale a Bs. 10.
- El pago es simulado con confirmación simple.
- Se registra la cantidad de flanes; el equivalente en Bs. se calcula.
- Donar al menos 1 flan desbloquea permanentemente las publicaciones del creador.
- Favoritos no desbloquean publicaciones.
- El feed muestra publicaciones de creadores a los que el seguidor ya donó.
- Los comentarios solo pueden crearse después de donar y solo los ve el creador.
- El creador puede editar nombre público, biografía, foto de perfil y banner.
- Cada creador puede tener una sola meta de apoyo.

## Metas de apoyo

Cada creador tendrá una sola meta de apoyo.

La meta estará compuesta únicamente por:
- Título.
- Descripción.

La meta sirve para incentivar a los seguidores a donar flanes.

No se implementará:
- Más de una meta por creador.
- Estado activo/inactivo.
- Progreso.
- Cantidad objetivo de flanes.
- Monto objetivo.

## Publicaciones

Los creadores podrán publicar posts.

Cada publicación deberá tener texto obligatorio y podrá incluir una imagen opcional.

Tipos permitidos:
- Texto solamente.
- Texto + imagen.

No se permitirán publicaciones que tengan solo imagen sin texto.

## Dashboard del creador

La página principal privada del creador mostrará sus publicaciones y los comentarios que tiene cada una.

Cada publicación del dashboard debe incluir:
- Texto.
- Imagen, si existe.
- Fecha de creación.
- Cantidad de comentarios.
- Lista de comentarios asociados.

Cada comentario debe incluir:
- Contenido.
- Fecha de creación.
- Nombre del seguidor que comentó.

El dashboard no mostrará comentarios de otros creadores ni permitirá acceso a seguidores.

## Reporte de ingresos del creador

El creador podrá consultar un reporte de ingresos en flanes filtrado por fecha de inicio y fecha final.

El reporte mostrará un historial de donaciones recibidas dentro del rango seleccionado y un resumen total.

Cada donación del historial debe incluir únicamente información relevante para el creador:
- Nombre del seguidor que donó.
- Cantidad de flanes.
- Equivalente en Bs.
- Fecha de donación.

No se mostrará el identificador técnico de la donación en la interfaz.

El resumen debe incluir:
- Fecha de inicio.
- Fecha final.
- Total de flanes.
- Total equivalente en Bs.
- Cantidad de donaciones.

## Historial de donaciones del seguidor

El seguidor podrá consultar su historial de donaciones realizadas.

El historial se podrá filtrar por:
- Fecha de inicio.
- Fecha final.
- Nombre del creador.

Cada donación del historial debe incluir únicamente información relevante para el seguidor:
- Nombre público del creador.
- Cantidad de flanes donados.
- Equivalente en Bs.
- Fecha de donación.

No se mostrará el identificador técnico de la donación en la interfaz.

El resumen debe incluir:
- Total de flanes donados.
- Total equivalente en Bs.
- Cantidad de donaciones encontradas.

## Búsqueda de creadores

Los seguidores podrán buscar creadores únicamente por nombre público.

La búsqueda no se realizará por biografía, email, meta ni publicaciones.

Cada resultado de búsqueda debe permitir entrar al perfil público del creador.

## Perfil público del creador

Cuando un seguidor entra al perfil de un creador, el sistema siempre mostrará:
- Identificador del creador para navegación interna.
- Nombre público.
- Biografía.
- Foto de perfil.
- Banner.
- Meta de apoyo.
- Estado de favorito.
- Estado de donación.

Si el seguidor todavía no donó, no verá publicaciones.

Si el seguidor ya donó al menos 1 flan, el perfil también mostrará las publicaciones del creador.

Los comentarios no se muestran en el perfil público porque solo son visibles para el creador.

## Favoritos

Un seguidor podrá marcar creadores como favoritos para encontrarlos fácilmente y acceder rápido a sus perfiles.

El listado de favoritos mostrará:
- Identificador del creador para navegación interna.
- Nombre público.
- Biografía breve.
- Foto de perfil.
- Estado de favorito.
- Estado de donación.

No se mostrarán publicaciones en el listado de favoritos.

Marcar como favorito no desbloquea publicaciones y no agrega automáticamente publicaciones al feed.

## Feed

El seguidor tendrá un feed tipo muro con publicaciones de los creadores a los que ya donó al menos una vez.

Como el práctico no define una funcionalidad separada de "seguir", para este proyecto se interpreta que un creador seguido para el feed es un creador al que el seguidor ya donó.

El feed mostrará publicaciones ordenadas por fecha de publicación descendente.

Cada publicación del feed debe incluir:
- Identificador de la publicación.
- Identificador del creador.
- Nombre público del creador.
- Foto de perfil del creador.
- Texto.
- Imagen, si existe.
- Fecha de publicación.

Los comentarios no se muestran en el feed porque solo son visibles para el creador.

## Paginación

Los listados grandes usarán paginación simple con `page` y `limit`.

Aplica a:
- Feed.
- Búsqueda de creadores.
- Favoritos.
- Historial de donaciones del seguidor.
- Reporte de ingresos del creador.

Valores por defecto:
- `page = 1`
- `limit = 10`

Límite máximo recomendado:
- `limit = 50`

## Permisos de edición y eliminación

El creador puede editar:
- Perfil propio.
- Nombre público.
- Biografía.
- Foto de perfil.
- Banner.
- Meta propia.
- Publicaciones propias.

El creador puede eliminar:
- Meta propia.
- Publicaciones propias.

El seguidor puede eliminar:
- Favoritos propios.

No se permitirá editar ni eliminar donaciones desde la interfaz.

No se permitirá editar ni eliminar comentarios desde la interfaz para mantener el alcance simple.

## Autenticación

El sistema permitirá registro, inicio de sesión y cierre de sesión.

En el registro se solicitará:
- Nombre.
- Email.
- Contraseña.
- Rol.

Roles permitidos:
- CREADOR.
- SEGUIDOR.

Reglas:
- El email debe ser único.
- La contraseña debe tener mínimo 8 caracteres.
- El rol se elige al registrarse.
- El rol no es editable después del registro.
- Una cuenta de email solo puede pertenecer a un rol.
- Si una persona quiere actuar como creador y seguidor, debe crear dos cuentas con correos diferentes.

El login devolverá un JWT para acceder a rutas protegidas.

## Perfil del creador

Cuando un usuario se registra con rol CREADOR, el sistema crea automáticamente su perfil público.

Valores iniciales del perfil:
- `publicName`: igual al nombre del usuario registrado.
- `bio`: vacío.
- `profileImageUrl`: null.
- `bannerImageUrl`: null.

El creador puede editar:
- Nombre público.
- Biografía.
- Foto de perfil.
- Banner.

El creador no puede editar:
- Rol.
- Email desde el perfil.
- Totales de flanes.
- Donaciones recibidas.

## Perfil del seguidor

El sistema no tendrá una tabla separada `follower_profiles`.

Los seguidores usarán directamente los datos de la tabla `users`.

Motivo:
- El práctico no pide perfil público del seguidor.
- El seguidor solo necesita donar, comentar, marcar favoritos, ver feed e historial.
- Esto simplifica el modelo de datos y evita entidades innecesarias.

## Acceso a publicaciones

El acceso desbloqueado por una donación aplica al creador completo.

Cuando un seguidor dona al menos 1 flan a un creador:
- Obtiene acceso permanente a las publicaciones de ese creador.
- Puede ver publicaciones existentes y futuras de ese creador.
- El acceso no depende de una meta.
- El acceso no depende de una publicación específica.
- El acceso no se pierde si el creador elimina una publicación.

Si el creador elimina una publicación, esa publicación deja de mostrarse para todos, pero el seguidor conserva acceso a las demás publicaciones del creador.

## Meta opcional del creador

El perfil público del creador se mostrará aunque el creador todavía no haya definido su meta de apoyo.

La meta sirve para incentivar donaciones, pero no controla el acceso, no bloquea el perfil y no es requisito para recibir flanes.

Si el creador no tiene meta definida, el perfil mostrará un estado vacío o mensaje:

"Este creador aún no definió una meta de apoyo."

## Eliminación de publicaciones

El creador podrá eliminar sus propias publicaciones.

La eliminación será física.

Si una publicación tiene comentarios asociados, esos comentarios también se eliminarán.

Eliminar una publicación no elimina el acceso permanente que los seguidores tienen al creador. El acceso es al creador completo, no a publicaciones individuales.

## Eliminación de meta

El creador puede eliminar su meta de apoyo.

Cuando se elimina la meta:
- El perfil público queda con `goal: null`.
- Las donaciones no se eliminan.
- Las publicaciones no se eliminan.
- El acceso permanente de seguidores no se elimina.
- Los reportes e historiales no se modifican.

La meta solo funciona como incentivo para donar; no controla el acceso a publicaciones.

## Donaciones repetidas

Un seguidor puede donar varias veces al mismo creador.

La primera donación:
- Registra la donación.
- Crea acceso permanente al creador si todavía no existía.

Las siguientes donaciones:
- Se registran normalmente en el historial.
- Suman al reporte de ingresos del creador.
- No duplican el registro de acceso permanente.

El acceso permanente se representa como una relación única entre seguidor y creador.

## Independencia entre favoritos y donaciones

Favoritos y donaciones tienen propósitos distintos, aunque donar agrega automáticamente al creador a favoritos si no estaba.

Reglas:
- Un seguidor puede donar a un creador sin marcarlo como favorito.
- Un seguidor puede marcar como favorito a un creador sin donarle.
- Un seguidor puede donar y también marcar favorito al mismo creador.
- Marcar favorito no desbloquea publicaciones.
- Donar sí desbloquea publicaciones del creador.
- Favoritos sirve para acceso rápido al perfil.
- Donaciones sirven para apoyar al creador y desbloquear acceso.

## Relación entre donaciones y favoritos

Favoritos y donaciones tienen propósitos diferentes, pero una donación sí agrega automáticamente al creador a favoritos.

Reglas:
- Un seguidor puede marcar como favorito a un creador sin donarle.
- Un seguidor puede donar a un creador aunque antes no lo haya marcado como favorito.
- Cuando un seguidor dona a un creador, el sistema lo agrega automáticamente a favoritos si todavía no estaba agregado.
- Marcar favorito no desbloquea publicaciones.
- Donar sí desbloquea publicaciones del creador.
- El feed se basa en donaciones/acceso, no únicamente en favoritos.

## Quitar favoritos con acceso permanente

Un seguidor puede quitar de favoritos a un creador aunque ya le haya donado.

Quitar de favoritos:
- Elimina el acceso rápido del listado de favoritos.
- No elimina las donaciones realizadas.
- No elimina el acceso permanente al creador.
- No elimina publicaciones del feed si el seguidor ya tiene `creator_access`.

El acceso permanente depende de `creator_access`, no de `favorites`.

## Manejo de imágenes

El sistema usará Cloudinary para almacenar imágenes en producción. Para desarrollo/demo sin credenciales externas, el backend puede usar almacenamiento local servido por `/static`.

Se almacenarán en Cloudinary o en almacenamiento local, según configuración:
- Foto de perfil del creador.
- Banner del creador.
- Imagen opcional de publicaciones.

En la base de datos solo se guardará:
- URL segura de la imagen.
- `public_id` de Cloudinary o identificador `local:` para archivos locales.

Cuando el creador reemplaza una imagen, el sistema debe borrar la imagen anterior usando su identificador de almacenamiento.

Esto aplica a:
- Foto de perfil.
- Banner.
- Imagen de publicación.

Si se elimina una publicación con imagen, también se elimina la imagen asociada en Cloudinary o almacenamiento local.

## Reglas de validación

El sistema aplicará límites de caracteres y validaciones desde el backend usando Zod.

Límites principales:
- Publicación `text`: mínimo 1, máximo 2000 caracteres.
- Comentario `content`: mínimo 1, máximo 500 caracteres.
- Meta `title`: mínimo 3, máximo 100 caracteres.
- Meta `description`: mínimo 10, máximo 500 caracteres.
- Biografía `bio`: máximo 500 caracteres.
- Nombre público `publicName`: mínimo 2, máximo 100 caracteres.
- Contraseña: mínimo 8, máximo 100 caracteres.
- Donación `flanQuantity`: entero mínimo 1.

## Nombre público único

El nombre público del creador será único.

No pueden existir dos creadores con el mismo `publicName`.

Motivo:
- La búsqueda de creadores será solo por nombre público.
- El nombre único evita ambigüedad en resultados y perfiles.

Cuando un creador se registra, su perfil se crea automáticamente con `publicName = name`.

Si ese nombre público ya existe, el sistema debe rechazar el registro o solicitar un nombre diferente.

Cuando un creador edita su nombre público, el sistema debe validar que no esté usado por otro creador.

## Seeders para demo

El proyecto incluirá datos de prueba para facilitar la demostración del sistema.

Datos mínimos:
- 2 creadores.
- 2 seguidores.
- 1 meta por creador.
- 3 publicaciones por creador.
- Donaciones de prueba.
- Comentarios de prueba.
- Favoritos de prueba.
- Registros de acceso permanente generados por donaciones.

Los seeders permitirán demostrar búsqueda, perfiles, publicaciones bloqueadas/desbloqueadas, feed, favoritos, historial de donaciones, reporte de ingresos y dashboard del creador.

## Estrategia de IDs

Todas las entidades principales del sistema usarán UUID como identificador primario.

Esto aplica a:
- Usuarios.
- Perfiles de creadores.
- Metas.
- Publicaciones.
- Donaciones.
- Accesos permanentes.
- Comentarios.
- Favoritos.

Los IDs se exponen en la API solo cuando el frontend los necesita para navegar o ejecutar acciones.
No se mostrarán IDs técnicos en reportes o pantallas donde no aporten valor al usuario.

## Rutas frontend por rol

El frontend tendrá rutas separadas por rol.

Rutas públicas:
- `/`
- `/login`
- `/register`

Rutas de creador:
- `/creator/dashboard`
- `/creator/profile`
- `/creator/posts`
- `/creator/goal`
- `/creator/report`

Rutas de seguidor:
- `/follower/search`
- `/follower/creators/:creatorId`
- `/follower/favorites`
- `/follower/feed`
- `/follower/donations`

Después del login:
- CREADOR redirige a `/creator/dashboard`.
- SEGUIDOR redirige a `/follower/feed`.

Si un usuario intenta entrar a una ruta que no corresponde a su rol, se redirige a su dashboard correspondiente.

## README final

El proyecto incluirá un README completo con:

- Descripción del proyecto.
- Stack tecnológico.
- Estructura de carpetas.
- Variables de entorno.
- Instalación local.
- Comandos del backend.
- Comandos del frontend.
- Migraciones con Sequelize.
- Seeders para demo.
- Deploy del backend en Render.
- Deploy del frontend en Netlify.
- Configuración de NeonDB.
- Configuración de Cloudinary opcional y fallback local para demo.
- Rutas principales.
- Endpoints principales.
- Reglas clave del sistema.
