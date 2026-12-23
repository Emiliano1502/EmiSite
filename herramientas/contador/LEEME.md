# Contador de visitas de EMI'S WORLD

Un Worker de Cloudflare con una base D1 guarda el total de visitas. El blog lo
lee con un `<script>` y lo dibuja con los dígitos GIF de siempre. Cuenta una
visita cada vez que alguien abre `inicio.html` en una ventana nueva, igual que
el contador de cookies, y solo si la visita viene de `emiliano1502.github.io`.

Cabe en el plan gratuito de Cloudflare (100 000 peticiones al día).

## Ponerlo en marcha (una sola vez)

Necesitas Node.js y una cuenta gratuita de Cloudflare. Desde esta carpeta:

```bash
cd herramientas/contador
npx wrangler login
npx wrangler d1 create emi-contador
```

El último comando imprime un `database_id`. Cópialo en `wrangler.toml`, en
lugar de `PEGA-AQUI-EL-ID-DE-LA-BASE`. Luego:

```bash
npx wrangler d1 execute emi-contador --remote --file esquema.sql
npx wrangler deploy
```

`deploy` imprime la dirección del Worker, algo como
`https://emi-contador.TU-SUBDOMINIO.workers.dev`. Pégala, sin `/` al final, en
`archivo/comun.js`:

```js
var CONTADOR = 'https://emi-contador.TU-SUBDOMINIO.workers.dev';
```

Haz commit y push. Mientras `CONTADOR` esté vacío, el blog sigue usando el
contador de cookies de cada computadora.

## Revisar o cambiar el número

```bash
npx wrangler d1 execute emi-contador --remote --command "SELECT total FROM visitas"
npx wrangler d1 execute emi-contador --remote --command "UPDATE visitas SET total = 100"
```

Para ver el total desde el navegador abre `https://.../ver`.
