# Sistema de Correos con Resend

## Objetivo

Este modulo agrega notificaciones por correo para tres momentos importantes del ecommerce:

1. validacion de cuenta al registrarse,
2. confirmacion de compra al cliente,
3. aviso de nueva compra al administrador.

## Configuracion propuesta

### Desarrollo

Modo recomendado:

```env
MAIL_MODE=console
MAIL_FROM_NAME=Orbit Market
MAIL_FROM_EMAIL=no-reply@orbitmarket.dev
MAIL_ADMIN_EMAIL=admin@orbitmarket.dev
APP_BASE_URL=http://localhost:3000
```

En este modo no se envia un correo real.
El backend imprime en consola el contenido del mensaje para que puedas revisar:

- destinatario,
- asunto,
- HTML generado.

Es ideal para bootcamp porque permite probar el flujo completo sin depender todavia de una cuenta externa.

### Produccion

Modo recomendado:

```env
MAIL_MODE=resend
MAIL_FROM_NAME=Orbit Market
MAIL_FROM_EMAIL=no-reply@midominio.com
MAIL_ADMIN_EMAIL=admin@midominio.com
APP_BASE_URL=https://midominio.com
RESEND_API_KEY=re_xxxxxxxxx
```

En produccion usamos Resend como proveedor transaccional.

Segun la documentacion oficial, la integracion en Node.js se hace con:

- `const { Resend } = require('resend')`
- `const resend = new Resend(apiKey)`
- `resend.emails.send({ from, to, subject, html })`

Fuentes oficiales:

- [Resend Docs](https://resend.com/docs)
- [Send with Node.js](https://resend.com/docs/send-with-nodejs)
- [Send Email API](https://resend.com/docs/api-reference/emails/send-email)

## Servicio creado

Archivo principal:

- `src/services/mail.service.js`

Funciones expuestas:

- `sendAccountVerificationEmail`
- `sendOrderConfirmationEmail`
- `sendAdminNewOrderEmail`

## Plantillas HTML

Se dejaron como funciones simples para que los estudiantes vean que:

- el HTML puede construirse dinamicamente,
- las variables llegan como datos,
- mas adelante se puede migrar a un motor de templates de correo si hace falta.

Archivos:

- `src/mail/templates/accountVerification.template.js`
- `src/mail/templates/orderConfirmation.template.js`
- `src/mail/templates/adminNewOrder.template.js`

## Integracion con registro

La integracion se hace en `auth.service.js`:

1. se crea el usuario,
2. se genera y guarda el token de verificacion,
3. se hace `COMMIT`,
4. recien despues se intenta enviar el correo.

Esta secuencia es importante porque enviar correo no forma parte de la transaccion de base de datos.

## Integracion con checkout

La integracion se hace en `checkout.service.js`:

1. se valida stock,
2. se crea orden,
3. se descuenta stock,
4. se vacia carrito,
5. se hace `COMMIT`,
6. recien despues se envian los correos al cliente y al admin.

## Regla pedagogica clave

Nunca conviene mezclar una transaccion de base de datos con el envio de un email como si fueran la misma cosa.

La base de datos puede hacer `ROLLBACK`.
Un email ya enviado no puede "desenviarse".

Por eso el patron mas sano para bootcamp y proyectos reales simples es:

- primero confirmar la persistencia en base,
- despues disparar efectos externos como email.
