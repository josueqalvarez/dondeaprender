# Créditos y licencias de imágenes

Las ilustraciones y las imágenes Open Graph se crearon para el proyecto. La fotografía de Inicio procede de Pexels y las de los artículos, de Unsplash (ver más abajo).

| Imagen | Ruta | Uso | Origen | Licencia |
|---|---|---|---|---|
| Ruta de aprendizaje de IA y programación | `public/images/ilustraciones/aprender-ia-y-programacion-en-espanol.svg` | Sin uso desde diciembre de 2026 (antes, hero de Inicio) | Creada para el proyecto (SVG vectorial) | Propiedad de dondeaprender |
| Red neuronal y asistente conversacional | `public/images/ilustraciones/aprender-inteligencia-artificial-desde-cero.svg` | Cabecera de `/categoria/inteligencia-artificial` y tarjeta en `/categorias` | Creada para el proyecto (SVG) | Propiedad de dondeaprender |
| Editor de código y terminal | `public/images/ilustraciones/aprender-programacion-desde-cero.svg` | Cabecera de `/categoria/programacion` y tarjeta en `/categorias` | Creada para el proyecto (SVG) | Propiedad de dondeaprender |
| Lista de comprobación y cursos comparados | `public/images/ilustraciones/como-elegir-un-curso-online.svg` | Cabecera de `/cursos` (hasta diciembre de 2026, también hero de Inicio) | Creada para el proyecto (SVG) | Propiedad de dondeaprender |
| Brújula y caminos de aprendizaje | `public/images/ilustraciones/proyecto-independiente-dondeaprender.svg` | Cabecera de `/informacion/sobre-nosotros` | Creada para el proyecto (SVG) | Propiedad de dondeaprender |
| Open Graph general | `public/images/og/dondeaprender-og.png` | Inicio y páginas sin imagen propia (legales, contacto) | Creada para el proyecto (1200×630, PNG con paleta) | Propiedad de dondeaprender |
| Open Graph de categorías | `public/images/og/categorias-ia-y-programacion-og.png` | `/categorias` | Creada para el proyecto (1200×630) | Propiedad de dondeaprender |
| Open Graph de IA | `public/images/og/aprender-inteligencia-artificial-og.png` | `/categoria/inteligencia-artificial` | Creada para el proyecto (1200×630) | Propiedad de dondeaprender |
| Open Graph de programación | `public/images/og/aprender-programacion-og.png` | `/categoria/programacion` | Creada para el proyecto (1200×630) | Propiedad de dondeaprender |
| Open Graph de cursos | `public/images/og/cursos-ia-programacion-og.png` | `/cursos` | Creada para el proyecto (1200×630) | Propiedad de dondeaprender |
| Open Graph de Sobre nosotros | `public/images/og/sobre-dondeaprender-og.png` | `/informacion/sobre-nosotros` | Creada para el proyecto (1200×630) | Propiedad de dondeaprender |
| Logotipo | `public/images/marca/dondeaprender-logo.png` | Logo de `Organization` (JSON-LD) y `apple-touch-icon` (512×512) | Creado para el proyecto a partir del icono de libro de la cabecera | Propiedad de dondeaprender. El trazo del libro reproduce el icono «book-open» de Lucide (licencia ISC), ya usado en la cabecera del sitio |
| Favicon | `public/favicon.svg` | Icono del navegador | Creado para el proyecto (mismo diseño que el logotipo) | Igual que el logotipo |

## Fotografía de Inicio

Descargada el 25 de diciembre de 2026, recortada a 1120×840 y convertida a WebP. [Licencia Pexels](https://www.pexels.com/license/): uso gratuito, sin atribución obligatoria.

| Archivo en `public/images/fotos/` | Contenido | Autor | Origen |
|---|---|---|---|
| `aprender-en-internet-a-cualquier-edad.webp` | Niño y mujer mayor con una tablet (hero de Inicio, imagen LCP) | Kampus Production | https://www.pexels.com/photo/grandchild-and-grandma-looking-at-a-phone-6248426/ |

## Fotografías de artículos

Descargadas el 25 de diciembre de 2026, recortadas a 1280×720 y convertidas a WebP. [Licencia Unsplash](https://unsplash.com/license): uso gratuito, también comercial, sin atribución obligatoria.

| Archivo en `public/images/articulos/` | Contenido | Autor | Origen |
|---|---|---|---|
| `velas-artesanales.webp` | Velas en frasco | @brittaniburns | https://unsplash.com/photos/JbLuAdWm4tg |
| `reposteria-por-encargo.webp` | Pastel decorado | @stephen2002 | https://unsplash.com/photos/LRIQuZyxKRM |
| `pasteleria-para-mascotas.webp` | Galletas para perros | @okeykat | https://unsplash.com/photos/w6elADh_jww |
| `exfoliantes-artesanales.webp` | Exfoliante de café | @spxclicks | https://unsplash.com/photos/NOrDDsrPb_4 |
| `piezas-en-arcilla-fria.webp` | Aretes de arcilla | @jazminantoinette | https://unsplash.com/photos/kVuPfz-3HKw |
| `accesorios-en-resina.webp` | Colgantes de resina | @sanlad | https://unsplash.com/photos/Cgp-CkpTJ_o |
| `cajas-con-flores-eternas.webp` | Caja con rosas | @nathanfr | https://unsplash.com/photos/EPDJv908ywI |
| `decoracion-con-globos.webp` | Arco de globos | @happyfilms | https://unsplash.com/photos/wrcGYRgGzmw |

## Cómo regenerar las imágenes Open Graph

1. `python3 scripts/og/generar-og.py <carpeta>` genera una plantilla HTML por imagen (usa las ilustraciones SVG y las tipografías del sitio).
2. Captura cada plantilla con Chrome sin interfaz a 1200×630 (`--headless=new --window-size=1200,630 --screenshot=...`).
3. Optimiza el PNG (por ejemplo, reduciendo a una paleta de 256 colores) y cópialo en `public/images/og/`.
