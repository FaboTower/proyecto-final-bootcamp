# Especificacion RESTful para Ecommerce Fullstack

## Introduccion

Este documento define una propuesta completa de API RESTful para un ecommerce desarrollado con Node.js y Express. Esta pensado para estudiantes de bootcamp, por lo que combina buenas practicas reales con una estructura sencilla de implementar.

Base URL sugerida:

```text
/api/v1
```

Formato general de respuestas:

```json
{
  "ok": true,
  "data": {},
  "message": "Operacion realizada correctamente"
}
```

Formato general de error:

```json
{
  "ok": false,
  "message": "Descripcion del error",
  "errors": [
    {
      "field": "email",
      "message": "El correo es obligatorio"
    }
  ]
}
```

## Reglas Generales de la API

- Todas las rutas privadas deben usar autenticacion.
- La autenticacion puede implementarse con JWT para mantener la API stateless.
- Los recursos deben responder en JSON.
- Los nombres de rutas deben estar en plural cuando representan colecciones.
- Las consultas de listado deben soportar `page`, `limit`, `sort` y filtros relevantes.
- Los ids se consideran numericos (`id` de tipo entero largo).

## Niveles de Acceso

### Publico

No requiere token.

### Autenticado

Requiere token valido de usuario cliente o administrador.

### Admin

Requiere token valido y rol `administrador`.

---

## 1. Home Publica para Landing

Estas rutas permiten cargar la portada del ecommerce.

### GET `/home`

Obtiene informacion publica para la landing: banners simples, productos destacados, marcas visibles y testimonios aprobados.

- Acceso: Publico
- Query opcionales:
  - `featuredLimit`
  - `brandLimit`
  - `testimonialLimit`

Ejemplo request:

```http
GET /api/v1/home?featuredLimit=8&brandLimit=6&testimonialLimit=4
```

Ejemplo response `200 OK`:

```json
{
  "ok": true,
  "data": {
    "featuredProducts": [
      {
        "id": 1,
        "nombre": "Zapatilla Nova Sprint",
        "slug": "zapatilla-nova-sprint",
        "precio": 59990,
        "imagen_principal": "https://placehold.co/800x800?text=Nova+Sprint"
      }
    ],
    "brands": [
      {
        "id": 1,
        "nombre": "Nova Run",
        "logo_url": "https://placehold.co/240x120?text=Nova+Run"
      }
    ],
    "testimonials": [
      {
        "id": 1,
        "autor": "Carla Mendoza",
        "titulo": "Compra muy clara",
        "calificacion": 5
      }
    ]
  }
}
```

Validaciones:

- Los limites deben ser enteros positivos.
- Se recomienda fijar maximos, por ejemplo `20`.

Codigos recomendados:

- `200 OK`
- `400 Bad Request`

---

## 2. Autenticacion

### POST `/auth/register`

Registra un nuevo usuario cliente.

- Acceso: Publico
- Body:
  - `nombre`
  - `apellido`
  - `email`
  - `password`

Ejemplo request:

```json
{
  "nombre": "Lucia",
  "apellido": "Perez",
  "email": "lucia@correo.com",
  "password": "ClaveSegura123"
}
```

Ejemplo response `201 Created`:

```json
{
  "ok": true,
  "message": "Usuario registrado correctamente. Revisa tu correo para validar la cuenta.",
  "data": {
    "id": 15,
    "nombre": "Lucia",
    "apellido": "Perez",
    "email": "lucia@correo.com",
    "email_verificado": false,
    "rol": "cliente"
  }
}
```

Validaciones:

- `nombre` obligatorio, minimo 2 caracteres.
- `apellido` obligatorio, minimo 2 caracteres.
- `email` obligatorio, formato valido, unico.
- `password` obligatoria, minimo 8 caracteres.

Codigos recomendados:

- `201 Created`
- `400 Bad Request`
- `409 Conflict`

### POST `/auth/login`

Autentica al usuario y devuelve token.

- Acceso: Publico
- Body:
  - `email`
  - `password`

Ejemplo request:

```json
{
  "email": "carla@tiendabootcamp.cl",
  "password": "ClaveSegura123"
}
```

Ejemplo response `200 OK`:

```json
{
  "ok": true,
  "message": "Inicio de sesion correcto",
  "data": {
    "token": "jwt.token.de.ejemplo",
    "user": {
      "id": 2,
      "nombre": "Carla",
      "apellido": "Mendoza",
      "email": "carla@tiendabootcamp.cl",
      "rol": "cliente"
    }
  }
}
```

Validaciones:

- `email` obligatorio.
- `password` obligatoria.
- Debe existir el usuario.
- La contrasena debe coincidir.
- Se recomienda bloquear login si la cuenta esta inactiva.

Codigos recomendados:

- `200 OK`
- `400 Bad Request`
- `401 Unauthorized`
- `403 Forbidden`

### GET `/auth/me`

Devuelve el perfil del usuario autenticado.

- Acceso: Autenticado
- Headers:
  - `Authorization: Bearer <token>`

Ejemplo response `200 OK`:

```json
{
  "ok": true,
  "data": {
    "id": 2,
    "nombre": "Carla",
    "apellido": "Mendoza",
    "email": "carla@tiendabootcamp.cl",
    "email_verificado": true,
    "rol": "cliente"
  }
}
```

Codigos recomendados:

- `200 OK`
- `401 Unauthorized`

### POST `/auth/logout`

En una API con JWT puede manejarse del lado cliente. Igual puede existir para registrar cierre de sesion o invalidar refresh token.

- Acceso: Autenticado

Ejemplo response `200 OK`:

```json
{
  "ok": true,
  "message": "Sesion cerrada correctamente"
}
```

Codigos recomendados:

- `200 OK`
- `401 Unauthorized`

---

## 3. Validacion de Correo

### POST `/auth/verify-email/request`

Solicita reenviar correo de verificacion.

- Acceso: Autenticado

Ejemplo response `200 OK`:

```json
{
  "ok": true,
  "message": "Si la cuenta aun no esta verificada, se envio un nuevo correo."
}
```

### POST `/auth/verify-email/confirm`

Confirma la verificacion del correo mediante token.

- Acceso: Publico
- Body:
  - `token`

Ejemplo request:

```json
{
  "token": "token-de-verificacion"
}
```

Ejemplo response `200 OK`:

```json
{
  "ok": true,
  "message": "Correo verificado correctamente"
}
```

Validaciones:

- El token debe existir.
- El token no debe estar vencido.
- La cuenta no debe estar verificada previamente.

Codigos recomendados:

- `200 OK`
- `400 Bad Request`
- `404 Not Found`
- `409 Conflict`

---

## 4. Productos

### GET `/products`

Lista productos publicos.

- Acceso: Publico
- Query opcionales:
  - `page`
  - `limit`
  - `search`
  - `categoryId`
  - `brandId`
  - `minPrice`
  - `maxPrice`
  - `featured`
  - `sort`

Ejemplo request:

```http
GET /api/v1/products?page=1&limit=12&search=nova&categoryId=1&featured=true&sort=price_asc
```

Ejemplo response `200 OK`:

```json
{
  "ok": true,
  "data": {
    "items": [
      {
        "id": 1,
        "nombre": "Zapatilla Nova Sprint",
        "slug": "zapatilla-nova-sprint",
        "precio": 59990,
        "stock": 28,
        "destacado": true,
        "categoria": "Zapatillas",
        "marca": "Nova Run"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 12,
      "totalItems": 1,
      "totalPages": 1
    }
  }
}
```

Validaciones:

- `page` y `limit` deben ser enteros positivos.
- `minPrice` y `maxPrice` deben ser enteros positivos.
- `featured` debe ser booleano.
- `sort` debe pertenecer a una lista permitida.

Codigos recomendados:

- `200 OK`
- `400 Bad Request`

### GET `/products/:id`

Obtiene detalle de un producto por id.

- Acceso: Publico
- Parametros de ruta:
  - `id`

Ejemplo response `200 OK`:

```json
{
  "ok": true,
  "data": {
    "id": 1,
    "nombre": "Zapatilla Nova Sprint",
    "slug": "zapatilla-nova-sprint",
    "descripcion_larga": "Modelo comodo y respirable...",
    "precio": 59990,
    "stock": 28,
    "destacado": true,
    "categoria": {
      "id": 1,
      "nombre": "Zapatillas"
    },
    "marca": {
      "id": 1,
      "nombre": "Nova Run"
    },
    "imagenes": [
      {
        "id": 1,
        "url": "https://placehold.co/800x800?text=Nova+Sprint",
        "es_principal": true
      }
    ]
  }
}
```

Codigos recomendados:

- `200 OK`
- `404 Not Found`

### POST `/products`

Crea un producto.

- Acceso: Admin
- Body:
  - `categoria_id`
  - `marca_id`
  - `nombre`
  - `slug`
  - `descripcion_corta`
  - `descripcion_larga`
  - `sku`
  - `precio`
  - `stock`
  - `destacado`
  - `activo`

Ejemplo request:

```json
{
  "categoria_id": 1,
  "marca_id": 1,
  "nombre": "Zapatilla Nova Cloud",
  "slug": "zapatilla-nova-cloud",
  "descripcion_corta": "Modelo liviano para caminata",
  "descripcion_larga": "Pensado para uso diario y trayectos largos.",
  "sku": "NR-ZAP-004",
  "precio": 72990,
  "stock": 18,
  "destacado": true,
  "activo": true
}
```

Ejemplo response `201 Created`:

```json
{
  "ok": true,
  "message": "Producto creado correctamente",
  "data": {
    "id": 16,
    "nombre": "Zapatilla Nova Cloud",
    "slug": "zapatilla-nova-cloud"
  }
}
```

Validaciones:

- `categoria_id` y `marca_id` deben existir.
- `nombre` obligatorio.
- `slug` obligatorio y unico.
- `sku` obligatorio y unico.
- `precio` entero positivo o cero.
- `stock` entero positivo o cero.

Codigos recomendados:

- `201 Created`
- `400 Bad Request`
- `409 Conflict`

### PUT `/products/:id`

Actualiza un producto completo.

- Acceso: Admin

Codigos recomendados:

- `200 OK`
- `400 Bad Request`
- `404 Not Found`
- `409 Conflict`

### PATCH `/products/:id`

Actualiza parcialmente un producto.

- Acceso: Admin

Uso recomendado:

- stock
- precio
- destacado
- activo

### DELETE `/products/:id`

Elimina logicamente o desactiva un producto.

- Acceso: Admin

Respuesta sugerida `200 OK`:

```json
{
  "ok": true,
  "message": "Producto desactivado correctamente"
}
```

Codigos recomendados:

- `200 OK`
- `404 Not Found`

---

## 5. Imagenes de Producto

### POST `/products/:id/images`

Agrega una imagen a un producto.

- Acceso: Admin
- Parametros de ruta:
  - `id`
- Body:
  - `url`
  - `texto_alternativo`
  - `es_principal`
  - `orden`

Validaciones:

- `url` obligatoria.
- Si `es_principal = true`, no debe haber otra imagen principal activa para ese producto.
- `orden` debe ser entero positivo.

### DELETE `/products/:productId/images/:imageId`

Elimina una imagen de producto.

- Acceso: Admin

Codigos recomendados:

- `200 OK`
- `404 Not Found`

---

## 6. Categorias

### GET `/categories`

Lista categorias activas.

- Acceso: Publico

Ejemplo response:

```json
{
  "ok": true,
  "data": [
    {
      "id": 1,
      "nombre": "Zapatillas",
      "slug": "zapatillas"
    }
  ]
}
```

### GET `/categories/:id`

Detalle de categoria.

- Acceso: Publico

### POST `/categories`

Crea categoria.

- Acceso: Admin
- Body:
  - `nombre`
  - `slug`
  - `descripcion`
  - `activa`

Validaciones:

- `nombre` obligatorio y unico.
- `slug` obligatorio y unico.

### PUT `/categories/:id`

Actualiza categoria.

- Acceso: Admin

### DELETE `/categories/:id`

Desactiva o elimina categoria segun estrategia definida.

- Acceso: Admin

Codigos recomendados:

- `200 OK`
- `400 Bad Request`
- `404 Not Found`
- `409 Conflict`

---

## 7. Marcas

### GET `/brands`

Lista marcas activas.

- Acceso: Publico
- Query opcionales:
  - `landing=true`

Ejemplo request:

```http
GET /api/v1/brands?landing=true
```

Ejemplo response:

```json
{
  "ok": true,
  "data": [
    {
      "id": 1,
      "nombre": "Nova Run",
      "slug": "nova-run",
      "logo_url": "https://placehold.co/240x120?text=Nova+Run",
      "mostrar_en_landing": true
    }
  ]
}
```

### GET `/brands/:id`

Detalle de marca.

- Acceso: Publico

### POST `/brands`

Crea una marca.

- Acceso: Admin
- Body:
  - `nombre`
  - `slug`
  - `descripcion`
  - `logo_url`
  - `sitio_web`
  - `mostrar_en_landing`
  - `activa`

Validaciones:

- `nombre` obligatorio y unico.
- `slug` obligatorio y unico.
- `sitio_web`, si existe, debe tener formato URL.

### PUT `/brands/:id`

Actualiza marca.

- Acceso: Admin

### DELETE `/brands/:id`

Desactiva marca.

- Acceso: Admin

---

## 8. Carrito

### GET `/cart`

Obtiene el carrito activo del usuario autenticado.

- Acceso: Autenticado

Ejemplo response `200 OK`:

```json
{
  "ok": true,
  "data": {
    "id": 1,
    "estado": "activo",
    "items": [
      {
        "id": 1,
        "producto_id": 2,
        "nombre": "Zapatilla Nova Pace",
        "cantidad": 1,
        "precio_unitario": 68990,
        "subtotal": 68990
      }
    ],
    "total_items": 1,
    "total": 68990
  }
}
```

Codigos recomendados:

- `200 OK`
- `401 Unauthorized`

### POST `/cart/items`

Agrega producto al carrito.

- Acceso: Autenticado
- Body:
  - `producto_id`
  - `cantidad`

Ejemplo request:

```json
{
  "producto_id": 1,
  "cantidad": 2
}
```

Ejemplo response `201 Created`:

```json
{
  "ok": true,
  "message": "Producto agregado al carrito",
  "data": {
    "producto_id": 1,
    "cantidad": 2
  }
}
```

Validaciones:

- `producto_id` debe existir.
- `cantidad` entero positivo.
- `cantidad` no debe superar stock disponible.
- Si el item ya existe en el carrito, se puede acumular cantidad.

Codigos recomendados:

- `201 Created`
- `400 Bad Request`
- `404 Not Found`
- `409 Conflict`

### PATCH `/cart/items/:itemId`

Actualiza cantidad de un item del carrito.

- Acceso: Autenticado
- Parametros de ruta:
  - `itemId`
- Body:
  - `cantidad`

Ejemplo request:

```json
{
  "cantidad": 3
}
```

Validaciones:

- `cantidad` entero positivo.
- El item debe pertenecer al carrito activo del usuario.

### DELETE `/cart/items/:itemId`

Elimina item del carrito.

- Acceso: Autenticado

Ejemplo response:

```json
{
  "ok": true,
  "message": "Item eliminado del carrito"
}
```

### DELETE `/cart`

Vaciar carrito completo.

- Acceso: Autenticado

Codigos recomendados:

- `200 OK`
- `401 Unauthorized`
- `404 Not Found`

---

## 9. Checkout Simulado

### POST `/checkout`

Confirma la compra usando el carrito activo y genera una orden.

- Acceso: Autenticado
- Body sugerido:
  - `payment_method`
  - `shipping_address`
  - `notes`

Ejemplo request:

```json
{
  "payment_method": "transferencia_simulada",
  "shipping_address": "Av. Siempre Viva 123, Santiago",
  "notes": "Entregar en horario de oficina"
}
```

Ejemplo response `201 Created`:

```json
{
  "ok": true,
  "message": "Checkout realizado correctamente",
  "data": {
    "orden_id": 5,
    "numero_orden": "ORD-20260325-0005",
    "estado": "pagada",
    "total": 85970
  }
}
```

Validaciones:

- El carrito debe existir y tener items.
- El usuario debe estar autenticado.
- Se recomienda exigir correo verificado para comprar.
- Debe haber stock suficiente para todos los items.
- Debe crearse la orden y descontarse stock en una transaccion.

Codigos recomendados:

- `201 Created`
- `400 Bad Request`
- `401 Unauthorized`
- `409 Conflict`

---

## 10. Ordenes

### GET `/orders`

Lista ordenes del usuario autenticado.

- Acceso: Autenticado
- Query opcionales:
  - `page`
  - `limit`
  - `status`

Ejemplo response:

```json
{
  "ok": true,
  "data": {
    "items": [
      {
        "id": 1,
        "numero_orden": "ORD-20260325-0001",
        "estado": "pagada",
        "total": 85970,
        "created_at": "2026-03-13T10:00:00.000Z"
      }
    ]
  }
}
```

### GET `/orders/:id`

Detalle de una orden del usuario autenticado.

- Acceso: Autenticado
- Regla:
  - un cliente solo puede ver sus propias ordenes,
  - un admin puede ver cualquiera.

Ejemplo response:

```json
{
  "ok": true,
  "data": {
    "id": 1,
    "numero_orden": "ORD-20260325-0001",
    "estado": "pagada",
    "subtotal": 85970,
    "total": 85970,
    "items": [
      {
        "producto_id": 1,
        "nombre_producto": "Zapatilla Nova Sprint",
        "cantidad": 1,
        "precio_unitario": 59990,
        "subtotal": 59990
      }
    ]
  }
}
```

Codigos recomendados:

- `200 OK`
- `401 Unauthorized`
- `403 Forbidden`
- `404 Not Found`

### PATCH `/orders/:id/status`

Actualiza el estado de una orden.

- Acceso: Admin
- Body:
  - `estado`

Ejemplo request:

```json
{
  "estado": "enviada"
}
```

Ejemplo response:

```json
{
  "ok": true,
  "message": "Estado de la orden actualizado correctamente"
}
```

Validaciones:

- `estado` debe pertenecer a la lista permitida:
  - `pendiente`
  - `pagada`
  - `enviada`
  - `entregada`
  - `cancelada`

Codigos recomendados:

- `200 OK`
- `400 Bad Request`
- `401 Unauthorized`
- `403 Forbidden`
- `404 Not Found`

### GET `/admin/orders`

Lista todas las ordenes del sistema.

- Acceso: Admin
- Query opcionales:
  - `page`
  - `limit`
  - `status`
  - `userId`

Codigos recomendados:

- `200 OK`
- `401 Unauthorized`
- `403 Forbidden`

---

## 11. Testimonios

### GET `/testimonials`

Lista testimonios aprobados para frontend publico.

- Acceso: Publico

### POST `/testimonials`

Crea un testimonio del cliente autenticado.

- Acceso: Autenticado
- Body:
  - `titulo`
  - `contenido`
  - `calificacion`

Validaciones:

- `contenido` obligatorio.
- `calificacion` entero entre 1 y 5.

Codigos recomendados:

- `201 Created`
- `400 Bad Request`
- `401 Unauthorized`

### GET `/admin/testimonials`

Lista testimonios para moderacion.

- Acceso: Admin

### PATCH `/admin/testimonials/:id`

Aprueba, destaca o actualiza moderacion.

- Acceso: Admin
- Body:
  - `aprobado`
  - `destacado`

---

## 12. Usuarios y Perfil

### GET `/users/profile`

Devuelve perfil del usuario autenticado.

- Acceso: Autenticado

### PATCH `/users/profile`

Actualiza datos basicos del perfil.

- Acceso: Autenticado
- Body posibles:
  - `nombre`
  - `apellido`
  - `telefono`
  - `avatar_url`

Validaciones:

- No permitir cambiar `rol_id`.
- No permitir cambiar `email_verificado` manualmente.

### GET `/admin/users`

Lista usuarios del sistema.

- Acceso: Admin

### PATCH `/admin/users/:id/status`

Activa o desactiva un usuario.

- Acceso: Admin

---

## Tabla Resumen de Acceso

### Publicos

- `GET /home`
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/verify-email/confirm`
- `GET /products`
- `GET /products/:id`
- `GET /categories`
- `GET /categories/:id`
- `GET /brands`
- `GET /brands/:id`
- `GET /testimonials`
- `GET /health`

### Requieren autenticacion

- `GET /auth/me`
- `POST /auth/logout`
- `POST /auth/verify-email/request`
- `GET /cart`
- `POST /cart/items`
- `PATCH /cart/items/:itemId`
- `DELETE /cart/items/:itemId`
- `DELETE /cart`
- `POST /checkout`
- `GET /orders`
- `GET /orders/:id`
- `POST /testimonials`
- `GET /users/profile`
- `PATCH /users/profile`

### Requieren rol admin

- `POST /products`
- `PUT /products/:id`
- `PATCH /products/:id`
- `DELETE /products/:id`
- `POST /products/:id/images`
- `DELETE /products/:productId/images/:imageId`
- `POST /categories`
- `PUT /categories/:id`
- `DELETE /categories/:id`
- `POST /brands`
- `PUT /brands/:id`
- `DELETE /brands/:id`
- `GET /admin/orders`
- `PATCH /orders/:id/status`
- `GET /admin/testimonials`
- `PATCH /admin/testimonials/:id`
- `GET /admin/users`
- `PATCH /admin/users/:id/status`

---

## Criterios de Validacion Transversales

- Validar tipos de datos antes de llegar a la base.
- Sanitizar strings para evitar datos inconsistentes.
- Validar longitud minima y maxima.
- Validar ids numericos en params.
- Validar existencia de recursos relacionados antes de insertar.
- Validar unicidad en `email`, `slug`, `sku`.
- No confiar en datos del cliente para totales de compra.
- Los precios y subtotales deben calcularse en backend.

## Codigos HTTP Recomendados

- `200 OK`: consulta o actualizacion exitosa.
- `201 Created`: recurso creado correctamente.
- `204 No Content`: eliminacion sin cuerpo, si se prefiere ese estilo.
- `400 Bad Request`: validacion fallida o request mal formado.
- `401 Unauthorized`: falta autenticacion o token invalido.
- `403 Forbidden`: autenticado pero sin permisos.
- `404 Not Found`: recurso inexistente.
- `409 Conflict`: colision de negocio o duplicidad.
- `422 Unprocessable Entity`: opcional si el equipo quiere separar validaciones semanticas.
- `500 Internal Server Error`: error no controlado del servidor.

## Recomendacion Pedagogica Final

Para un bootcamp, conviene implementar la API en este orden:

1. `GET /health`
2. autenticacion y perfil
3. categorias y marcas
4. productos
5. carrito
6. checkout
7. ordenes
8. home publica y testimonios

Ese orden permite construir primero la base tecnica y despues el flujo principal de compra, que es el corazon del ecommerce.
