# Modulo de Carrito y Checkout

## Que resuelve este modulo

Este modulo implementa el flujo principal de compra:

1. obtener el carrito activo del usuario,
2. agregar productos,
3. cambiar cantidades,
4. eliminar items,
5. confirmar la compra mediante checkout.

## Servicios creados

### `cart.service.js`

Incluye la logica para:

- obtener o crear carrito activo,
- listar items,
- agregar producto,
- actualizar cantidad,
- eliminar item,
- vaciar carrito,
- recalcular totales desde los items.

### `checkout.service.js`

Incluye la logica para:

- validar usuario autenticado,
- validar correo verificado,
- validar stock disponible,
- crear orden,
- guardar snapshot de nombre, sku y precio en `orden_items`,
- descontar stock,
- vaciar el carrito usado,
- crear un carrito activo nuevo,
- ejecutar todo dentro de una transaccion.

## Por que el checkout debe ser transaccional

El checkout toca varias tablas al mismo tiempo:

- `carritos`
- `carrito_items`
- `ordenes`
- `orden_items`
- `productos`

Si una parte falla y las otras ya se guardaron, el sistema queda inconsistente. Por ejemplo:

- se crea la orden pero no se descuenta stock,
- se descuenta stock pero no se crean los items,
- se vacia el carrito pero falla la creacion de la orden.

Por eso se usa:

- `BEGIN`
- `COMMIT`
- `ROLLBACK`

La regla es: o se guarda todo correctamente, o no se guarda nada.

## Endpoints

- `GET /api/v1/cart`
- `POST /api/v1/cart/items`
- `PATCH /api/v1/cart/items/:itemId`
- `DELETE /api/v1/cart/items/:itemId`
- `DELETE /api/v1/cart`
- `POST /api/v1/checkout`

## Ejemplo de respuesta de carrito

```json
{
  "ok": true,
  "data": {
    "id": 1,
    "estado": "activo",
    "items": [
      {
        "id": 10,
        "producto_id": 2,
        "nombre": "Zapatilla Nova Pace",
        "slug": "zapatilla-nova-pace",
        "precio_unitario": 68990,
        "cantidad": 2,
        "subtotal": 137980,
        "imagen_principal": "https://placehold.co/800x800?text=Nova+Pace"
      }
    ],
    "total_items": 2,
    "total": 137980
  }
}
```

## Ejemplo de respuesta de checkout exitoso

```json
{
  "ok": true,
  "message": "Checkout realizado correctamente.",
  "data": {
    "order": {
      "id": 5,
      "numero_orden": "ORD-20260325-4821",
      "estado": "pagada",
      "subtotal": 85970,
      "total": 85970,
      "items": [
        {
          "producto_id": 1,
          "nombre_producto": "Zapatilla Nova Sprint",
          "sku_producto": "NR-ZAP-001",
          "cantidad": 1,
          "precio_unitario": 59990,
          "subtotal": 59990
        }
      ]
    },
    "newCart": {
      "id": 9,
      "estado": "activo",
      "items": [],
      "total_items": 0,
      "total": 0
    }
  }
}
```

## Errores pedagogicos importantes

- Si el producto no existe: `404`.
- Si la cantidad supera stock: `409`.
- Si el carrito esta vacio: `400`.
- Si el correo no esta verificado: `403`.

Estas respuestas ayudan a que frontend y backend hablen el mismo idioma.
