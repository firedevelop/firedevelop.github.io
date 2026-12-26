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

El email no aparece en la web. El formulario envía los mensajes con [FormSubmit](https://formsubmit.co)
(constante `FORM_ENDPOINT` en `assets/js/main.js`):

1. La primera vez que alguien envíe el formulario llegará un email de FormSubmit pidiendo **activar**
   el formulario. Hay que pulsar el enlace de confirmación.
2. Después, FormSubmit ofrece un **alias aleatorio**. Sustituye la dirección en `FORM_ENDPOINT` por
   `https://formsubmit.co/ajax/<alias>` para que el email no aparezca ni en el código.
