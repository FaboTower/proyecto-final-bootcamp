# Modulo de Autenticacion

## 1. Tablas o campos necesarios

La autenticacion usa estas estructuras:

- Tabla `usuarios`
  - `email`
  - `password_hash`
  - `email_verificado`
  - `email_verificado_at`
  - `activo`
- Tabla nueva `email_verification_tokens`
  - `usuario_id`
  - `token_hash`
  - `expires_at`
  - `used_at`

La idea es simple:

- `usuarios` guarda el estado principal de la cuenta.
- `email_verification_tokens` guarda tokens temporales para validar correo sin almacenar el token plano.

## 2. Flujo completo

1. El usuario se registra en `POST /api/v1/auth/register`.
2. El backend valida datos, hashea la contrasena con `bcryptjs` y crea el usuario.
3. El sistema genera un token aleatorio de verificacion.
4. El token se hashea y se guarda en `email_verification_tokens`.
5. En desarrollo, el token se devuelve en la respuesta para poder probar el flujo.
6. El usuario llama a `GET /api/v1/auth/verify-email?token=...`.
7. El backend marca `email_verificado = true`.
8. El usuario puede iniciar sesion y usar rutas protegidas.
9. Para comprar, ademas de estar autenticado, debe pasar por `requireVerifiedEmail`.

## 3. Seguridad aplicada

- Contrasenas hasheadas con `bcryptjs`.
- JWT firmado con `JWT_SECRET`.
- Prepared statements con `pg` usando placeholders `$1`, `$2`, etc.
- Token de verificacion almacenado como hash SHA-256.
- Middleware para autenticar.
- Middleware para verificar rol `administrador`.
- Middleware para impedir checkout sin correo validado.

## 4. Endpoints principales

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`
- `POST /api/v1/auth/verify-email/request`
- `GET /api/v1/auth/verify-email?token=...`
- `POST /api/v1/checkout`

## 5. Ejemplos de respuestas JSON

### Registro exitoso

```json
{
  "ok": true,
  "message": "Usuario registrado correctamente. Debes validar tu correo antes de comprar.",
  "data": {
    "user": {
      "id": 20,
      "nombre": "Lucia",
      "apellido": "Perez",
      "email": "lucia@correo.com",
      "email_verificado": false,
      "rol": "cliente"
    },
    "verification": {
      "token": "token-de-ejemplo",
      "verification_url": "/api/v1/auth/verify-email?token=token-de-ejemplo"
    }
  }
}
```

### Login exitoso

```json
{
  "ok": true,
  "message": "Inicio de sesion correcto.",
  "data": {
    "token": "jwt.token.de.ejemplo",
    "user": {
      "id": 20,
      "nombre": "Lucia",
      "apellido": "Perez",
      "email": "lucia@correo.com",
      "email_verificado": true,
      "rol": "cliente"
    }
  }
}
```

### Error por correo no verificado en checkout

```json
{
  "ok": false,
  "message": "Debes validar tu correo antes de realizar esta accion.",
  "errors": [
    {
      "field": "email",
      "message": "El correo aun no ha sido verificado."
    }
  ]
}
```

## 6. Archivos principales del modulo

- `src/routes/auth.routes.js`
- `src/controllers/auth.controller.js`
- `src/services/auth.service.js`
- `src/middlewares/authenticate.js`
- `src/middlewares/requireAdmin.js`
- `src/middlewares/requireVerifiedEmail.js`
- `src/validators/auth.validators.js`
- `src/utils/jwt.js`
- `src/utils/crypto.js`

## 7. Observacion docente

En una siguiente iteracion, este modulo puede crecer con:

- refresh tokens,
- recuperacion de contrasena,
- rate limiting para login,
- envio real de correo con proveedor externo.
