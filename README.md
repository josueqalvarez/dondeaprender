# dondeaprender.com

Frontend de demostración construido con React, Vite, Tailwind CSS, React Router y Lucide React.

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

- Los metadatos, las URLs canónicas y los datos estructurados verificables se actualizan en el cliente mediante `src/hooks/usePageMeta.js`. El HTML inicial no contiene los metadatos de cada ruta: para una solución robusta es necesario renderizado previo o en servidor.
- Los artículos y cursos de ejemplo tienen `isDemo: true`. Sus fichas, las páginas informativas incompletas y las listas o categorías sin contenido publicado usan `noindex`; el sitemap generado en cada compilación solo incluye páginas aptas para indexación. El catálogo con parámetros también usa `noindex` y apunta al catálogo canónico. `noindex` no impide que una página sea pública.
- `isDemo: false` es una señal explícita de publicación, no una revisión editorial automática. Antes de usarla, sustituye los textos compartidos de demostración por contenido original completo, verifica los datos y adapta las páginas y el sitemap a la fuente real de contenido. Al integrar Supabase, el sitemap debe generarse desde los registros publicados en el servidor o durante un despliegue actualizado.
- En Render, configura en **Redirects/Rewrites** una regla **Rewrite** con origen `/*` y destino `/index.html`. Los archivos existentes, como `robots.txt` y `sitemap.xml`, se sirven normalmente. La regla permite abrir rutas de React directamente, pero las rutas inexistentes seguirán respondiendo HTTP 200: se necesita configuración de servidor o renderizado en servidor para devolver un 404 real.
- Tras publicar y configurar el servidor, verifica las rutas, el HTML renderizado y el sitemap en Search Console. El archivo `SEO-AUDITORIA.md` contiene el diagnóstico y la estrategia editorial.

Para comprobar la lógica SEO: `node --test tests/seo.test.js`.

El servicio es síncrono porque utiliza datos locales. Al integrar Supabase habrá que adaptar sus métodos y consumidores a consultas asíncronas, con estados de carga y error. No hay autenticación, conexión ni credenciales de Supabase.

Los artículos, datos de cursos y páginas informativas son demostraciones. No se muestran enlaces de afiliado hasta disponer de destinos reales; el contenido legal deberá redactarse antes de publicar. Las fotografías de ejemplo se cargan desde Unsplash y las fuentes desde Google Fonts, por lo que requieren conexión.
