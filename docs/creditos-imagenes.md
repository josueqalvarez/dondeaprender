# Créditos y licencias de imágenes

Todas las imágenes añadidas en la rama `seo-contenido-imagenes` se crearon para el proyecto. No se usaron fotografías de bancos de imágenes, logotipos de terceros ni imágenes de personas.

| Imagen | Ruta | Uso | Origen | Licencia |
|---|---|---|---|---|
| Ruta de aprendizaje de IA y programación | `public/images/ilustraciones/aprender-ia-y-programacion-en-espanol.svg` | Hero de Inicio (imagen LCP) | Creada para el proyecto (SVG vectorial) | Propiedad de dondeaprender |
| Red neuronal y asistente conversacional | `public/images/ilustraciones/aprender-inteligencia-artificial-desde-cero.svg` | Cabecera de `/categoria/inteligencia-artificial` y tarjeta en `/categorias` | Creada para el proyecto (SVG) | Propiedad de dondeaprender |
| Editor de código y terminal | `public/images/ilustraciones/aprender-programacion-desde-cero.svg` | Cabecera de `/categoria/programacion` y tarjeta en `/categorias` | Creada para el proyecto (SVG) | Propiedad de dondeaprender |
| Lista de comprobación y cursos comparados | `public/images/ilustraciones/como-elegir-un-curso-online.svg` | Cabecera de `/cursos` | Creada para el proyecto (SVG) | Propiedad de dondeaprender |
| Brújula y caminos de aprendizaje | `public/images/ilustraciones/proyecto-independiente-dondeaprender.svg` | Cabecera de `/informacion/sobre-nosotros` | Creada para el proyecto (SVG) | Propiedad de dondeaprender |
| Open Graph general | `public/images/og/dondeaprender-og.png` | Inicio y páginas sin imagen propia (legales, contacto) | Creada para el proyecto (1200×630, PNG con paleta) | Propiedad de dondeaprender |
| Open Graph de categorías | `public/images/og/categorias-ia-y-programacion-og.png` | `/categorias` | Creada para el proyecto (1200×630) | Propiedad de dondeaprender |
| Open Graph de IA | `public/images/og/aprender-inteligencia-artificial-og.png` | `/categoria/inteligencia-artificial` | Creada para el proyecto (1200×630) | Propiedad de dondeaprender |
| Open Graph de programación | `public/images/og/aprender-programacion-og.png` | `/categoria/programacion` | Creada para el proyecto (1200×630) | Propiedad de dondeaprender |
| Open Graph de cursos | `public/images/og/cursos-ia-programacion-og.png` | `/cursos` | Creada para el proyecto (1200×630) | Propiedad de dondeaprender |
| Open Graph de Sobre nosotros | `public/images/og/sobre-dondeaprender-og.png` | `/informacion/sobre-nosotros` | Creada para el proyecto (1200×630) | Propiedad de dondeaprender |
| Logotipo | `public/images/marca/dondeaprender-logo.png` | Logo de `Organization` (JSON-LD) y `apple-touch-icon` (512×512) | Creado para el proyecto a partir del icono de libro de la cabecera | Propiedad de dondeaprender. El trazo del libro reproduce el icono «book-open» de Lucide (licencia ISC), ya usado en la cabecera del sitio |
| Favicon | `public/favicon.svg` | Icono del navegador | Creado para el proyecto (mismo diseño que el logotipo) | Igual que el logotipo |

## Cómo regenerar las imágenes Open Graph

1. `python3 scripts/og/generar-og.py <carpeta>` genera una plantilla HTML por imagen (usa las ilustraciones SVG y las tipografías del sitio).
2. Captura cada plantilla con Chrome sin interfaz a 1200×630 (`--headless=new --window-size=1200,630 --screenshot=...`).
3. Optimiza el PNG (por ejemplo, reduciendo a una paleta de 256 colores) y cópialo en `public/images/og/`.

## Imágenes existentes que no se modificaron

Las fichas de cursos y los artículos de demostración siguen usando fotografías enlazadas desde `images.unsplash.com` (definidas en `src/data/mock/content.js`). Están fuera del alcance de esta rama y desaparecerán al sustituir el contenido de demostración. Si se conservaran, habría que registrar aquí su autor y enlace según la [licencia de Unsplash](https://unsplash.com/license).
