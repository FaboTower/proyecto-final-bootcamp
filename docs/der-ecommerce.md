# DER del Ecommerce Fullstack

## Vista General

Este diagrama entidad-relacion resume el modelo de datos propuesto para el ecommerce. Esta pensado para estudiantes de bootcamp, por lo que prioriza claridad sobre complejidad tecnica.

## DER en Mermaid

```mermaid
erDiagram
    ROLES ||--o{ USUARIOS : "asigna"
    CATEGORIAS ||--o{ PRODUCTOS : "clasifica"
    MARCAS ||--o{ PRODUCTOS : "identifica"
    PRODUCTOS ||--o{ PRODUCTO_IMAGENES : "tiene"
    USUARIOS ||--o{ CARRITOS : "posee"
    CARRITOS ||--o{ CARRITO_ITEMS : "contiene"
    PRODUCTOS ||--o{ CARRITO_ITEMS : "aparece_en"
    USUARIOS ||--o{ ORDENES : "realiza"
    ORDENES ||--o{ ORDEN_ITEMS : "incluye"
    PRODUCTOS ||--o{ ORDEN_ITEMS : "referencia"
    USUARIOS ||--o{ TESTIMONIOS_CLIENTES : "publica"

    ROLES {
        bigint id PK
        varchar nombre UK
        text descripcion
        timestamptz created_at
        timestamptz updated_at
    }

    USUARIOS {
        bigint id PK
        bigint rol_id FK
        varchar nombre
        varchar apellido
        varchar email UK
        text password_hash
        boolean email_verificado
        timestamptz email_verificado_at
        boolean activo
        varchar telefono
        text avatar_url
        timestamptz created_at
        timestamptz updated_at
    }

    CATEGORIAS {
        bigint id PK
        varchar nombre UK
        varchar slug UK
        text descripcion
        boolean activa
        timestamptz created_at
        timestamptz updated_at
    }

    MARCAS {
        bigint id PK
        varchar nombre UK
        varchar slug UK
        text descripcion
        text logo_url
        text sitio_web
        boolean mostrar_en_landing
        boolean activa
        timestamptz created_at
        timestamptz updated_at
    }

    PRODUCTOS {
        bigint id PK
        bigint categoria_id FK
        bigint marca_id FK
        varchar nombre
        varchar slug UK
        varchar sku UK
        numeric precio
        integer stock
        boolean destacado
        boolean activo
        timestamptz created_at
        timestamptz updated_at
    }

    PRODUCTO_IMAGENES {
        bigint id PK
        bigint producto_id FK
        text url
        varchar texto_alternativo
        boolean es_principal
        integer orden
        timestamptz created_at
    }

    CARRITOS {
        bigint id PK
        bigint usuario_id FK
        varchar estado
        timestamptz created_at
        timestamptz updated_at
    }

    CARRITO_ITEMS {
        bigint id PK
        bigint carrito_id FK
        bigint producto_id FK
        integer cantidad
        numeric precio_unitario_referencia
        timestamptz created_at
        timestamptz updated_at
    }

    ORDENES {
        bigint id PK
        bigint usuario_id FK
        varchar numero_orden UK
        varchar estado
        numeric subtotal
        numeric total
        text observaciones
        timestamptz created_at
        timestamptz updated_at
    }

    ORDEN_ITEMS {
        bigint id PK
        bigint orden_id FK
        bigint producto_id FK
        varchar nombre_producto
        varchar sku_producto
        integer cantidad
        numeric precio_unitario
        numeric subtotal
        timestamptz created_at
    }

    TESTIMONIOS_CLIENTES {
        bigint id PK
        bigint usuario_id FK
        varchar titulo
        text contenido
        integer calificacion
        boolean aprobado
        boolean destacado
        timestamptz created_at
        timestamptz updated_at
    }
```

## Lectura Rapida del Diagrama

- `usuarios` depende de `roles` para gestionar permisos.
- `productos` depende de `categorias` y `marcas` para organizar el catalogo.
- `producto_imagenes` resuelve la necesidad de multiples imagenes por producto.
- `carritos` y `carrito_items` representan la compra en proceso.
- `ordenes` y `orden_items` representan la compra ya confirmada.
- `testimonios_clientes` permite mostrar opiniones reales o moderadas en la tienda.

## Recomendacion de Uso

Este archivo sirve muy bien para:

- incluirlo en la documentacion del proyecto,
- presentarlo en la defensa final,
- alinear al equipo antes de empezar el backend y la base de datos.
