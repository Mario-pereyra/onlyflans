# Acceptance Criteria - OnlyFlans

## Registro

- El usuario ingresa nombre, email, contraseña y rol.
- El nombre es obligatorio.
- El email es obligatorio y debe tener formato válido.
- El email debe ser único.
- La contraseña es obligatoria.
- La contraseña debe tener mínimo 8 caracteres.
- El rol debe ser CREADOR o SEGUIDOR.
- El rol no puede editarse después.
- Una cuenta de email solo puede estar asociada a un rol.
- La contraseña se guarda hasheada.

## Login

- El usuario ingresa email y contraseña.
- Si las credenciales son válidas, recibe un JWT.
- Si las credenciales son inválidas, recibe un error.
- El JWT incluye id de usuario y rol.
- Las rutas protegidas validan el JWT.
- Las rutas protegidas validan permisos por rol.

## Perfil de creador

- El creador puede crear y editar nombre público, biografía, foto y banner.
- El creador no puede cambiar su rol.
- Un seguidor puede ver foto, banner, nombre público, biografía y meta antes de donar.
- Un seguidor no puede ver publicaciones antes de donar.

## Meta

- Solo usuarios con rol CREADOR pueden crear o editar su meta.
- Cada creador puede tener una sola meta.
- La meta debe tener título y descripción.
- El título no puede estar vacío.
- La descripción no puede estar vacía.
- La meta no tendrá estado, progreso ni cantidad objetivo de flanes.
- El creador puede editar su propia meta.
- El creador puede eliminar su propia meta.
- Un creador no puede editar ni eliminar la meta de otro creador.
- La meta se muestra en el perfil público del creador.

## Donaciones

- Solo un seguidor autenticado puede donar.
- La cantidad mínima es 1 flan.
- 1 flan equivale a Bs. 10.
- El sistema muestra el equivalente en Bs. antes de confirmar.
- El pago es simulado.
- Al confirmar, se registra la cantidad de flanes.
- La primera donación desbloquea permanentemente las publicaciones del creador.

## Favoritos

- Solo usuarios con rol SEGUIDOR pueden marcar favoritos.
- Un seguidor puede marcar como favorito a cualquier creador.
- Un seguidor puede marcar como favorito aunque todavía no haya donado.
- Marcar favorito no desbloquea publicaciones.
- Marcar favorito no agrega publicaciones al feed.
- El listado de favoritos muestra creatorId, nombre público, biografía, foto de perfil, estado de favorito y estado de donación.
- El listado de favoritos no muestra publicaciones.
- El seguidor puede quitar creadores de favoritos.
- Si no hay favoritos, se muestra estado vacío.

## Feed

- Solo usuarios con rol SEGUIDOR pueden acceder al feed.
- El feed muestra publicaciones de creadores a los que el seguidor ya donó.
- El feed no muestra publicaciones de creadores marcados solo como favoritos.
- El feed no muestra publicaciones de creadores sin donación previa.
- Las publicaciones se ordenan por fecha descendente.
- Cada publicación muestra postId, creatorId, creatorName, creatorProfileImageUrl, text, imageUrl y createdAt.
- Los comentarios no se muestran en el feed.
- Si el seguidor no tiene publicaciones disponibles, se muestra estado vacío.

## Comentarios

- Solo seguidores pueden comentar.
- El seguidor debe haber donado al creador del post.
- El comentario no puede estar vacío.
- Los comentarios solo son visibles para el creador dueño del post.

## Publicaciones

- Solo usuarios con rol CREADOR pueden crear publicaciones.
- El texto de la publicación es obligatorio.
- La imagen es opcional.
- Se permite crear una publicación solo con texto.
- Se permite crear una publicación con texto e imagen.
- No se permite crear una publicación solo con imagen.
- No se permite crear una publicación sin texto y sin imagen.
- Solo el creador dueño puede ver y administrar sus propias publicaciones desde su página principal.
- Un seguidor solo puede ver publicaciones de un creador si ya le donó al menos 1 flan.

## Dashboard del creador

- Solo usuarios con rol CREADOR pueden acceder al dashboard.
- El creador ve únicamente sus propias publicaciones.
- Las publicaciones se muestran ordenadas de más recientes a más antiguas.
- Cada publicación muestra su texto.
- Cada publicación muestra su imagen si tiene una.
- Cada publicación muestra la cantidad de comentarios recibidos.
- Cada publicación muestra sus comentarios asociados.
- Cada comentario muestra contenido, fecha y nombre del seguidor.
- El dashboard no muestra email del seguidor.
- El dashboard muestra estado vacío si no hay publicaciones.
- El dashboard muestra publicaciones aunque no tengan comentarios.
- Un seguidor no puede acceder al dashboard del creador.

## Reporte de ingresos del creador

- Solo usuarios con rol CREADOR pueden acceder al reporte.
- El reporte recibe fecha de inicio y fecha final.
- El sistema muestra únicamente donaciones recibidas por el creador autenticado.
- Cada donación muestra nombre del seguidor, cantidad de flanes, equivalente en Bs. y fecha.
- El reporte no muestra el identificador técnico de la donación.
- El total de flanes se calcula sumando las donaciones del rango.
- El total en Bs. se calcula como `totalFlans * 10`.
- Si no hay donaciones en el rango, se muestra estado vacío.
- Un creador no puede ver el reporte de otro creador.
- Un seguidor no puede acceder a este reporte.

## Historial de donaciones del seguidor

- Solo usuarios con rol SEGUIDOR pueden acceder al historial.
- El historial permite filtrar por fecha de inicio, fecha final y nombre del creador.
- El sistema muestra únicamente donaciones realizadas por el seguidor autenticado.
- Cada donación muestra nombre del creador, cantidad de flanes, equivalente en Bs. y fecha.
- El historial no muestra el identificador técnico de la donación.
- El total de flanes donados se calcula sumando las donaciones filtradas.
- El total en Bs. se calcula como `totalFlansDonated * 10`.
- Si no hay donaciones que coincidan con los filtros, se muestra estado vacío.
- Un seguidor no puede ver el historial de otro seguidor.
- Un creador no puede acceder a este historial.

## Búsqueda de creadores

- Solo usuarios con rol SEGUIDOR pueden buscar creadores desde la interfaz de seguidores.
- La búsqueda se realiza únicamente por nombre público del creador.
- La búsqueda puede coincidir parcialmente con el nombre público.
- La búsqueda no usa biografía, email, meta ni publicaciones.
- Cada resultado muestra nombre público, foto de perfil, banner, biografía breve, estado de favorito y si ya donó.
- Cada resultado permite entrar al perfil del creador.
- Si no hay resultados, se muestra estado vacío.

## Perfil público del creador

- Un seguidor puede entrar al perfil público de un creador.
- El perfil siempre muestra creatorId, nombre público, biografía, foto, banner, meta, estado de favorito y estado de donación.
- Si el seguidor no donó, no se muestran publicaciones.
- Si el seguidor ya donó, se muestran las publicaciones del creador.
- Marcar favorito no desbloquea publicaciones.
- Donar al menos 1 flan desbloquea publicaciones permanentemente.
- Los comentarios no se muestran en el perfil público.
- Si el creador no tiene meta, se muestra estado vacío de meta.
- Si el creador no tiene publicaciones desbloqueadas, se muestra estado vacío de publicaciones.

## Paginación

- Los listados principales aceptan `page` y `limit`.
- Si `page` no se envía, se usa `1`.
- Si `limit` no se envía, se usa `10`.
- No se permite `limit` mayor a `50`.
- La respuesta incluye datos de paginación: page, limit, totalItems y totalPages.
- La paginación aplica a feed, búsqueda de creadores, favoritos, historial de donaciones y reporte de ingresos.

## Permisos de edición y eliminación

- El creador puede editar su perfil propio.
- El creador puede editar su nombre público, biografía, foto y banner.
- El creador puede editar y eliminar su meta propia.
- El creador puede editar y eliminar sus publicaciones propias.
- El creador no puede editar ni eliminar la meta o publicaciones de otro creador.
- El seguidor puede agregar y quitar favoritos propios.
- El seguidor no puede editar ni eliminar donaciones.
- El seguidor no puede editar ni eliminar comentarios.
- El creador no puede editar ni eliminar donaciones.
- El creador no puede editar ni eliminar comentarios recibidos.

## Perfil del creador

- Al registrar un usuario con rol CREADOR, se crea automáticamente un perfil público.
- El nombre público inicial del perfil es igual al nombre del usuario registrado.
- La biografía inicia vacía.
- La foto de perfil inicia como null.
- El banner inicia como null.
- El creador puede editar su nombre público.
- El creador puede editar su biografía.
- El creador puede subir o reemplazar foto de perfil.
- El creador puede subir o reemplazar banner.
- El creador no puede cambiar su rol.
- Un seguidor no puede crear ni editar perfil de creador.
- Un creador no puede editar el perfil de otro creador.

## Perfil del seguidor

- No existe perfil público separado para seguidores.
- No se crea tabla `follower_profiles`.
- Los datos del seguidor se toman desde `users`.
- El seguidor puede donar, comentar, marcar favoritos, ver feed e historial usando su cuenta base.

## Acceso a publicaciones

- Un seguidor sin donaciones no puede ver las publicaciones del creador.
- Un seguidor que dona al menos 1 flan obtiene acceso permanente al creador.
- El acceso permite ver publicaciones existentes y futuras del creador.
- El acceso no depende de una meta.
- El acceso no depende de una publicación específica.
- Si una publicación se elimina, el seguidor conserva acceso a las demás publicaciones del creador.
- Un creador puede ver sus propias publicaciones sin donar.
- Un creador no puede donar para obtener acceso a publicaciones de otro creador.

## Meta opcional del creador

- El perfil público del creador se puede ver aunque no tenga meta.
- El seguidor puede donar aunque el creador no tenga meta.
- Si no existe meta, el perfil muestra un estado vacío o mensaje informativo.
- La ausencia de meta no bloquea publicaciones desbloqueadas.
- La ausencia de meta no afecta el acceso permanente obtenido por donación.

## Eliminación de publicaciones

- Solo el creador dueño puede eliminar una publicación propia.
- Un creador no puede eliminar publicaciones de otro creador.
- Un seguidor no puede eliminar publicaciones.
- Si se elimina una publicación, también se eliminan sus comentarios asociados.
- La publicación eliminada deja de aparecer en dashboard, perfil público desbloqueado y feed.
- El acceso permanente del seguidor al creador no se elimina al borrar una publicación.

## Eliminación de meta

- Solo el creador dueño puede eliminar su meta.
- Un creador no puede eliminar la meta de otro creador.
- Un seguidor no puede eliminar metas ni la meta de un creador.
- Al eliminar la meta, el perfil público devuelve `goal: null`.
- Eliminar la meta no elimina donaciones.
- Eliminar la meta no elimina publicaciones.
- Eliminar la meta no elimina acceso permanente.
- Eliminar la meta no modifica reportes ni historiales.

## Donaciones repetidas

- Un seguidor puede donar varias veces al mismo creador.
- La primera donación crea acceso permanente al creador.
- Si el acceso permanente ya existe, no se crea un duplicado.
- Las donaciones posteriores se registran en `donations`.
- Todas las donaciones aparecen en el historial del seguidor.
- Todas las donaciones aparecen en el reporte de ingresos del creador.
- Todas las donaciones suman al total de flanes del creador.

## Independencia entre favoritos y donaciones

- El sistema permite donar a un creador aunque no esté en favoritos.
- El sistema permite marcar favorito a un creador aunque no se le haya donado.
- El sistema permite que un creador esté en favoritos y también tenga donación previa.
- Marcar favorito no crea `creator_access`.
- Donar crea `creator_access` si no existía.
- El feed se basa en donaciones/acceso, no en favoritos.

## Relación entre donaciones y favoritos

- El sistema permite marcar favorito a un creador aunque no se le haya donado.
- El sistema permite donar a un creador aunque no esté marcado previamente como favorito.
- Cuando un seguidor dona a un creador, el sistema lo agrega automáticamente a favoritos si no lo estaba.
- Si el creador ya estaba en favoritos, la donación no duplica el favorito.
- Marcar favorito no crea `creator_access`.
- Donar crea `creator_access` si no existía.
- El feed se basa en `creator_access`, no solo en favoritos.

## Quitar favoritos con acceso permanente

- Un seguidor puede quitar de favoritos a un creador al que ya donó.
- Quitar de favoritos no elimina `creator_access`.
- Quitar de favoritos no elimina donaciones.
- Quitar de favoritos no bloquea publicaciones ya desbloqueadas.
- Quitar de favoritos no elimina publicaciones del feed si el acceso permanente existe.
- El creador deja de aparecer en el listado de favoritos.

## Manejo de imágenes

- Las imágenes se almacenan en Cloudinary o, para desarrollo/demo sin credenciales, en almacenamiento local servido por el backend.
- La base de datos guarda URL y `public_id`.
- Al reemplazar foto de perfil, se borra la imagen anterior de Cloudinary o del almacenamiento local.
- Al reemplazar banner, se borra la imagen anterior de Cloudinary o del almacenamiento local.
- Al reemplazar imagen de publicación, se borra la imagen anterior de Cloudinary o del almacenamiento local.
- Al eliminar una publicación con imagen, se elimina la imagen de Cloudinary o del almacenamiento local.
- Un seguidor no puede subir ni reemplazar imágenes de creador.
- Un creador solo puede modificar imágenes de su propio perfil o publicaciones.

## Reglas de validación

- El backend valida los datos de entrada con Zod.
- Una publicación debe tener texto de 1 a 2000 caracteres.
- Un comentario debe tener contenido de 1 a 500 caracteres.
- La meta debe tener título de 3 a 100 caracteres.
- La meta debe tener descripción de 10 a 500 caracteres.
- La biografía del creador puede tener máximo 500 caracteres.
- El nombre público debe tener entre 2 y 100 caracteres.
- La contraseña debe tener mínimo 8 caracteres.
- La donación debe tener `flanQuantity` entero mayor o igual a 1.
- Si una validación falla, la API responde con error 400.

## Nombre público único

- El campo `publicName` debe ser único entre creadores.
- No se permite crear dos perfiles de creador con el mismo nombre público.
- No se permite editar el nombre público si ya está usado por otro creador.
- Si el nombre público ya existe, la API responde con error 409.
- La búsqueda de creadores se realiza sobre nombres públicos únicos.

## Seeders para demo

- El proyecto incluye datos de prueba para demostración.
- Los seeders crean al menos 2 creadores.
- Los seeders crean al menos 2 seguidores.
- Cada creador de prueba tiene una meta.
- Cada creador de prueba tiene al menos 3 publicaciones.
- Existen donaciones de prueba.
- Las donaciones de prueba crean acceso permanente.
- Existen favoritos de prueba.
- Existen comentarios de prueba en publicaciones desbloqueadas.
- Los datos de prueba no usan correos reales ni datos sensibles.

## Estrategia de IDs

- Las tablas principales usan UUID como identificador primario.
- Las claves foráneas usan UUID.
- Los parámetros de ruta como `creatorId` y `postId` se validan como UUID.
- No se usan IDs autoincrementales para entidades principales.
- Los IDs técnicos no se muestran en reportes si no aportan valor al usuario.

## Rutas frontend por rol

- El frontend tiene rutas públicas para login y registro.
- El frontend tiene rutas privadas de creador.
- El frontend tiene rutas privadas de seguidor.
- Un usuario no autenticado que entra a ruta protegida es redirigido a login.
- Un creador que intenta entrar a ruta de seguidor es redirigido a `/creator/dashboard`.
- Un seguidor que intenta entrar a ruta de creador es redirigido a `/follower/feed`.
- Después de login, CREADOR va a `/creator/dashboard`.
- Después de login, SEGUIDOR va a `/follower/feed`.
- El backend valida permisos aunque el frontend tenga rutas protegidas.

## README final

- El README explica cómo instalar el proyecto localmente.
- El README explica cómo configurar variables de entorno.
- El README incluye comandos del backend.
- El README incluye comandos del frontend.
- El README incluye migraciones Sequelize.
- El README incluye seeders.
- El README incluye deploy en Render.
- El README incluye deploy en Netlify.
- El README incluye conexión con NeonDB.
- El README incluye configuración de Cloudinary.
