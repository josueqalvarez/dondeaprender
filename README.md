# dondeaprender.com

Sitio de orientación para aprender inteligencia artificial y programación en español, construido con React, Vite, Tailwind CSS, React Router y Lucide React.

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
- `src/data/mock`: contenido de ejemplo.
- `src/services/contentService.js`: frontera de acceso a los datos.
- `src/context`: preferencia de apariencia persistida localmente.

La apariencia predeterminada es clara; si el usuario cambia el tema, su elección se conserva localmente. La página `/categorias` reúne las categorías disponibles y el menú de navegación permite acceder tanto a ella como a cada categoría individual.

## SEO y despliegue

- `npm run build` compila el cliente, genera un build SSR y **prerenderiza cada ruta** (`scripts/prerender.mjs`) en `dist/<ruta>/index.html`, con contenido, `title`, `description`, `canonical`, Open Graph y JSON-LD en el HTML inicial. React hidrata ese HTML en el navegador.
- Los metadatos se construyen con `src/seo/head.js` (función pura usada en build y en cliente) a través de `usePageMeta`.
- Los textos de las páginas principales están en `src/content/editorial.js`, separados de los datos de cursos y artículos (`src/data`, accesibles vía `src/services/contentService.js`).
- Los artículos y cursos de ejemplo tienen `isDemo: true`: llevan `noindex` en el HTML y no entran en el sitemap. `isDemo: false` publica la ficha (sitemap y prerenderizado automáticos).
- En Render, la regla **Rewrite** `/*` → `/index.html` sigue siendo válida: los archivos existentes (cada `ruta/index.html`, `robots.txt`, `sitemap.xml`) se sirven antes que la regla. Ver `docs/informe-seo.md` para el tratamiento del 404.
- Comprobaciones: `npm test`, `node scripts/validar-seo.mjs` y `node scripts/servir-dist.mjs 4174` (servidor local que imita Render).
- Informe completo: `docs/informe-seo.md`. Créditos de imágenes: `docs/creditos-imagenes.md`.

Para comprobar la lógica SEO: `npm test`.

El servicio es síncrono porque utiliza datos locales. Al integrar Supabase habrá que adaptar sus métodos y consumidores a consultas asíncronas, con estados de carga y error. No hay autenticación, conexión ni credenciales de Supabase.

Los artículos y los datos de cursos son demostraciones. No se muestran enlaces de afiliado hasta disponer de destinos reales. Las fotografías de ejemplo de esas fichas se cargan desde Unsplash y las fuentes desde Google Fonts, por lo que requieren conexión.
