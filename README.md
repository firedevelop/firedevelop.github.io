# fireDevelop — Consultora tecnológica

Web corporativa de [firedevelop.com](https://firedevelop.com): una consultora tecnológica generalista
(desarrollo web, e-commerce, ERP, inteligencia artificial, SaaS, cloud, redes y ciberseguridad).

Sitio 100 % estático (HTML + CSS + JS vanilla), sin dependencias ni paso de compilación.
Se publica con **GitHub Pages** desde la rama `main` (dominio en `CNAME`).

## Estructura

```
index.html              Página principal (todas las secciones)
404.html                Página de error
assets/css/main.css     Estilos (variables de diseño en :root)
assets/js/main.js       Menú, animaciones y envío del formulario
assets/img/             Logo (SVG), favicon, icono iOS e imagen Open Graph
robots.txt, sitemap.xml SEO
```

## Desarrollo local

```bash
python3 -m http.server 8000
```

Abre http://localhost:8000

## Editar contenido habitual

- **Servicios**: sección `#servicios` en `index.html` (tarjetas `.card`).
- **Sectores**: sección `#sectores` (tarjetas `.sector`).
- **Casos**: sección `#casos`. Cada caso es un `<article class="case">` con reto, solución y resultado.
  Los clientes no se nombran por confidencialidad.
- **Colores y tipografías**: variables CSS al principio de `assets/css/main.css`.

Tras cambiar CSS o JS, sube el número `?v=` en las etiquetas `<link>`/`<script>` de `index.html`
para forzar que los navegadores descarguen la nueva versión.

## Fotografías

Las fotos son de [Unsplash](https://unsplash.com) (licencia gratuita para uso comercial) y se cargan
desde `images.unsplash.com`.

## Formulario de contacto

El email no aparece en el HTML. El formulario envía los mensajes con [Web3Forms](https://web3forms.com)
a firedevelop.com@gmail.com:

1. Pide una Access Key gratuita en web3forms.com con el email de destino.
2. Pégala en la constante `WEB3FORMS_KEY` de `assets/js/main.js` (es pública por diseño).
3. Mientras la constante esté vacía se usa [FormSubmit](https://formsubmit.co) como respaldo.

Si el envío falla, el visitante ve un enlace `mailto:` con el mensaje ya redactado, para no perder el contacto.

## Logotipo

`assets/img/`:

- `logo-mark.svg`: símbolo (hexágono con llama), sin texto.
- `logo-mark-white.svg`: símbolo en blanco con la llama calada, para fondos oscuros o fotos.
- `logo.svg` / `logo-white.svg`: logotipo completo. El texto usa la fuente Manrope (Google Fonts, licencia
  OFL); instálala para verlo correctamente fuera de la web.
- `favicon.svg`, `apple-touch-icon.png`, `og.png`.
