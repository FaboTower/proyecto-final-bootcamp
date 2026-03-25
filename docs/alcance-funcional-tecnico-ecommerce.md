# Documento de Alcance Funcional y Tecnico

## 1. Objetivo General del Sistema

Desarrollar un ecommerce fullstack que permita a los usuarios explorar productos, registrarse, iniciar sesion, gestionar un carrito de compras y completar pedidos, mientras que los administradores puedan administrar catalogo, stock y pedidos desde el backend.

El objetivo pedagogico del proyecto es integrar los conocimientos del bootcamp en una solucion cliente-servidor completa, aplicando desarrollo frontend, backend, modelado de base de datos, consumo de APIs RESTful, autenticacion y buenas practicas de organizacion del codigo.

## 2. Perfiles de Usuario

### 2.1 Visitante

Usuario no autenticado que puede navegar por el catalogo, buscar productos y visualizar detalles, pero no puede finalizar compras ni acceder a funcionalidades de administracion.

### 2.2 Cliente Registrado

Usuario autenticado que puede:

- editar su perfil basico,
- agregar y quitar productos del carrito,
- confirmar una compra,
- consultar el historial de pedidos.

### 2.3 Administrador

Usuario con permisos de gestion que puede:

- crear, editar y eliminar productos,
- actualizar stock y precios,
- revisar pedidos realizados,
- cambiar el estado de los pedidos.

## 3. Funcionalidades del MVP

El MVP debe enfocarse en cubrir el flujo principal de compra y administracion minima del negocio.

### 3.1 Autenticacion y usuarios

- Registro de nuevos usuarios.
- Inicio de sesion con email y contrasena.
- Cierre de sesion.
- Proteccion de rutas segun rol.

### 3.2 Catalogo de productos

- Listado de productos.
- Vista de detalle de producto.
- Busqueda por nombre.
- Filtro basico por categoria.

### 3.3 Carrito de compras

- Agregar productos al carrito.
- Modificar cantidad de productos.
- Eliminar productos del carrito.
- Visualizar subtotal y total estimado.

### 3.4 Proceso de compra

- Confirmar pedido desde el carrito.
- Registrar pedido en base de datos.
- Descontar stock al confirmar la compra.
- Mostrar mensaje de confirmacion.

### 3.5 Panel de administracion

- Alta de productos.
- Edicion de productos.
- Baja logica o eliminacion controlada de productos.
- Visualizacion de pedidos.
- Cambio de estado del pedido: pendiente, pagado, enviado, entregado.

### 3.6 Integracion con APIs RESTful

- Consumo de API propia del backend para productos, usuarios, carrito y pedidos.
- Posible consumo de una API externa complementaria, por ejemplo para datos de imagenes, categorias o simulacion de pagos/envios, si el equipo desea enriquecer el proyecto.

## 4. Funcionalidades Fuera de Alcance

Para mantener el proyecto realista dentro del tiempo de bootcamp, no se consideran parte del MVP:

- Pasarela de pago real con tarjetas.
- Integracion real con empresas de envio.
- Sistema de cupones avanzado.
- Wishlist o lista de favoritos.
- Recomendaciones personalizadas.
- Chat en vivo con soporte.
- Panel analitico avanzado con metricas de negocio.
- Aplicacion mobile nativa.
- Multimoneda y multilenguaje.
- Microservicios o arquitectura distribuida.

## 5. Reglas de Negocio Principales

- Un usuario debe estar registrado y autenticado para finalizar una compra.
- Un producto no puede venderse si su stock disponible es cero.
- La cantidad solicitada en el carrito no puede superar el stock disponible.
- El precio aplicado al pedido sera el precio vigente al momento de confirmar la compra.
- Cada pedido debe quedar asociado a un unico usuario.
- Solo el administrador puede crear, editar o eliminar productos.
- Solo el administrador puede cambiar el estado de un pedido.
- Un pedido confirmado debe persistirse con detalle de productos, cantidades, precio unitario y total.
- El stock debe actualizarse al confirmar una compra exitosa.
- Los datos obligatorios de registro deben validarse antes de persistirse.

## 6. Stack Tecnologico

### 6.1 Frontend

- HTML5 para la estructura.
- CSS3 para estilos personalizados.
- Bootstrap para maquetacion responsive y componentes visuales.
- JavaScript vanilla para interactividad en cliente.
- Handlebars como motor de plantillas para renderizado dinamico del lado del servidor o vistas reutilizables.

### 6.2 Backend

- Node.js como entorno de ejecucion.
- Express.js para construccion de rutas, middlewares y API REST.

### 6.3 Base de datos

- PostgreSQL como base de datos relacional.

### 6.4 Herramientas recomendadas

- `pg` o un ORM liviano como Sequelize, segun el nivel del equipo.
- `express-session` o JWT para autenticacion.
- `bcrypt` para hash de contrasenas.
- `dotenv` para variables de entorno.
- `nodemon` para desarrollo.
- `method-override` si se usan formularios HTML con acciones PUT o DELETE.

## 7. Arquitectura General Cliente-Servidor

Se propone una arquitectura monolitica cliente-servidor, adecuada para un proyecto academico fullstack.

### 7.1 Cliente

El frontend sera responsable de:

- mostrar vistas al usuario,
- capturar interacciones,
- enviar solicitudes HTTP al backend,
- renderizar informacion dinamica con Handlebars y JavaScript.

### 7.2 Servidor

El backend sera responsable de:

- exponer rutas web y/o endpoints REST,
- aplicar validaciones de negocio,
- gestionar autenticacion y autorizacion,
- consultar y persistir informacion en PostgreSQL,
- devolver respuestas HTML o JSON segun el flujo implementado.

### 7.3 Base de datos

La base de datos almacenara entidades principales como:

- usuarios,
- productos,
- categorias,
- carritos,
- detalle_carrito,
- pedidos,
- detalle_pedido.

### 7.4 Flujo general

1. El usuario navega por el frontend y solicita informacion.
2. El cliente envia una peticion HTTP al servidor.
3. Express procesa la solicitud mediante rutas, controladores y servicios.
4. El servidor consulta o actualiza PostgreSQL.
5. El backend responde con HTML renderizado o JSON.
6. El frontend actualiza la interfaz y muestra el resultado al usuario.

## 8. Propuesta de Estructura de Carpetas

La siguiente estructura busca separar responsabilidades y facilitar el mantenimiento:

```text
proyecto-final-bootcamp/
├── docs/
│   └── alcance-funcional-tecnico-ecommerce.md
├── public/
│   ├── css/
│   ├── js/
│   ├── img/
│   └── vendor/
├── src/
│   ├── app.js
│   ├── server.js
│   ├── config/
│   │   ├── db.js
│   │   └── env.js
│   ├── routes/
│   │   ├── web/
│   │   ├── api/
│   │   └── index.js
│   ├── controllers/
│   │   ├── web/
│   │   └── api/
│   ├── services/
│   ├── models/
│   ├── middlewares/
│   ├── validators/
│   ├── views/
│   │   ├── layouts/
│   │   ├── partials/
│   │   ├── home.handlebars
│   │   ├── products/
│   │   ├── cart/
│   │   ├── auth/
│   │   └── admin/
│   └── database/
│       ├── schema.sql
│       ├── seeds.sql
│       └── migrations/
├── tests/
│   ├── integration/
│   └── unit/
├── .env.example
├── package.json
└── README.md
```

## 9. Criterios de Aceptacion por Modulo

### 9.1 Modulo de autenticacion

- El sistema permite registrar un usuario con datos obligatorios validados.
- El usuario puede iniciar sesion con credenciales validas.
- Las contrasenas se almacenan cifradas.
- Las rutas protegidas no son accesibles sin autenticacion.

### 9.2 Modulo de catalogo

- El usuario puede visualizar un listado de productos cargados desde la base de datos.
- Cada producto muestra nombre, precio, imagen, categoria y disponibilidad.
- El usuario puede ingresar al detalle de un producto.
- La busqueda y filtro basico devuelven resultados consistentes.

### 9.3 Modulo de carrito

- El usuario autenticado puede agregar productos al carrito.
- El sistema impide agregar cantidades mayores al stock disponible.
- El usuario puede actualizar cantidades y eliminar productos.
- El total del carrito se recalcula correctamente ante cada cambio.

### 9.4 Modulo de pedidos

- El usuario puede confirmar la compra desde el carrito.
- Al confirmar, se genera un pedido con su detalle completo.
- El stock de los productos se actualiza correctamente.
- El usuario recibe una confirmacion visible del pedido realizado.

### 9.5 Modulo de administracion

- El administrador puede crear productos nuevos con validaciones basicas.
- El administrador puede editar precio, descripcion, categoria y stock.
- El administrador puede eliminar o desactivar productos segun la estrategia definida.
- El administrador puede visualizar pedidos y actualizar su estado.

### 9.6 Modulo API REST

- Existen endpoints REST para productos, usuarios, carrito y pedidos.
- Las respuestas siguen una estructura consistente.
- Los errores se devuelven con codigos HTTP adecuados.
- Los endpoints protegidos exigen autenticacion y autorizacion cuando corresponde.

## Cierre

Este documento define un alcance claro, alcanzable y coherente con un proyecto final de bootcamp. La recomendacion docente es priorizar primero la experiencia minima completa de compra, luego robustecer validaciones y finalmente mejorar la interfaz o agregar integraciones opcionales.

Si el equipo ejecuta bien este MVP, podra demostrar competencias reales en frontend, backend, bases de datos, integracion de APIs y arquitectura web fullstack.
