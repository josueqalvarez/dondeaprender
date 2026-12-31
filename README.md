# dondeaprender.com

Sitio informativo en español sobre los lugares de internet donde aprender distintos temas, construido con React, Vite, Tailwind CSS, React Router y Lucide React.

## Desarrollo

```sh
npm install
npm run dev
npm run build
npm run preview
```

Las rutas de React Router requieren que el servidor de producción responda con `index.html` para las rutas que no correspondan a archivos estáticos.

## Estructura y datos

- `src/pages`: páginas y rutas de contenido.
- `src/components` y `src/layouts`: interfaz compartida.
- `src/services/contentService.js`: frontera de acceso a los datos.
- `src/services/contentQueries.js`: consultas a Supabase, compartidas por el navegador y la compilación.
- `src/context`: preferencia de apariencia persistida localmente.

La apariencia predeterminada es clara; si el usuario cambia el tema, su elección se conserva localmente. La página `/categorias` reúne las categorías disponibles y el menú de navegación permite acceder tanto a ella como a cada categoría individual.

## SEO y despliegue

- `npm run build` compila el cliente, genera un build SSR y **prerenderiza cada ruta** (`scripts/prerender.mjs`) en `dist/<ruta>/index.html`, con contenido, `title`, `description`, `canonical`, Open Graph y JSON-LD en el HTML inicial. React hidrata ese HTML en el navegador.
- Todas las URLs internas llevan **barra final** (`src/components/common/Link.jsx` y `withSlash` en `src/seo/site.js`): Render sirve `ruta/index.html` en `/ruta/`, pero en `/ruta` responde con la portada. `index.html` redirige `/ruta` a `/ruta/`.
- Los metadatos se construyen con `src/seo/head.js` (función pura usada en build y en cliente) a través de `usePageMeta`.
- Los textos de las páginas principales están en `src/content/editorial.js`, separados de los datos de cursos y artículos (accesibles vía `src/services/contentService.js`).
- Un artículo o curso se publica con `status = 'published'` en Supabase; con cualquier otro valor no aparece en el sitio.
- El Blog abre con un destacado (`featuredArticle` en `src/services/contentQueries.js`): el artículo con más `articles.views` o, mientras esa columna no exista o esté a cero, el último publicado.
- Una categoría sin guía en `src/content/editorial.js` tiene página, pero con `noindex` y fuera del sitemap.
- En Render, la regla **Rewrite** `/*` → `/index.html` sigue siendo válida: los archivos existentes (cada `ruta/index.html`, `robots.txt`, `sitemap.xml`) se sirven antes que la regla. Ver `docs/informe-seo.md` para el tratamiento del 404.
- Comprobaciones: `npm test`, `node scripts/validar-seo.mjs` y `node scripts/servir-dist.mjs 4174` (servidor local que imita Render).
- Informe completo: `docs/informe-seo.md`. Créditos de imágenes: `docs/creditos-imagenes.md`.

Para comprobar la lógica SEO: `npm test`.

## Supabase

Requiere `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` en `.env` y en el entorno de compilación del hosting.

- Las tablas `categories` (con `is_active`), `courses` y `articles` (con `status = 'published'`) se consultan al compilar, para el prerenderizado y el sitemap, y de nuevo en el navegador (`src/hooks/useContent.js`).
- Si Supabase no responde, `npm run build` falla. Tras publicar o cambiar contenido hay que volver a compilar para que su HTML y el sitemap se actualicen.
- `courses.description` y `articles.content` admiten bloques separados por una línea en blanco (`src/components/common/parseProse.js`): párrafos, `## ` y `### ` para títulos, `- ` y `1. ` para listas, tablas con `|`, `> ` para recuadros, `**negrita**`, `[texto](enlace)`, código entre líneas ` ``` ` e imágenes propias 16:9 (1280×720) `![alt](/images/articulos/archivo.webp "pie opcional")`.
- Video vertical de YouTube, solo en su bloque: `![título](https://youtu.be/ID "https://www.instagram.com/reel/…/")`. La segunda dirección es opcional y añade el botón «Ver en Instagram».
- En los artículos, lo anterior al primer `## ` es la respuesta inicial; los `## ` forman el índice, y `excerpt` se muestra como entradilla bajo el título.
- Los enlaces de afiliado se escriben `[texto](https://… "afiliado")`: se marcan con `rel="sponsored"` y la etiqueta «(curso)». Si el enlace ocupa él solo un bloque, se muestra como botón.
- Una sección `## Preguntas frecuentes` con preguntas en `### ` se muestra como desplegables y genera el JSON-LD `FAQPage`.
- El comando `/articulo` de Claude Code (`.claude/skills/articulo/SKILL.md`) redacta artículos de tipo top o informativo con este formato.
- `courses.currency` es un código ISO (`USD`, `EUR`…).

Las fuentes se cargan desde Google Fonts, por lo que requieren conexión.
