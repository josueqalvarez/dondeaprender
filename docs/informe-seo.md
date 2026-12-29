# Informe de auditoría, contenido, imágenes y SEO — dondeaprender.com

Fecha: 20 de diciembre de 2026 · Rama: `seo-contenido-imagenes` (sin push ni despliegue)

## 1. Resumen ejecutivo

- **Problema principal detectado:** el sitio era una SPA de React renderizada solo en el cliente. El HTML que recibían Googlebot, Bing y los rastreadores de IA era `<div id="root"></div>` con un título genérico («dondeaprender.com») y una descripción que hablaba de «demostración». Además, todas las páginas del alcance salvo Inicio y `/categorias` estaban marcadas `noindex` y las páginas legales contenían *lorem ipsum*.
- **Solución aplicada:** prerenderizado estático en el build (sin dependencias nuevas): cada ruta conocida se genera como HTML completo con su contenido, `title`, `description`, `canonical`, `robots`, Open Graph, Twitter Cards y JSON-LD. React hidrata ese HTML en el navegador, así que buscador, menú, modo oscuro y filtros siguen funcionando igual.
- **Contenido:** se redactaron desde cero Inicio, `/categorias`, las dos guías de categoría, la página general de `/cursos` y las seis páginas informativas, con criterios editoriales explícitos, aviso de afiliados honesto y fuentes citadas.
- **Imágenes:** 5 ilustraciones SVG propias, 6 imágenes Open Graph de 1200×630, logotipo y favicon, con la paleta del sitio y probadas en modo claro y oscuro.
- **Resultado medido (Lighthouse móvil, local):** SEO 66 → 100 en `/cursos` y en la categoría de IA, Buenas prácticas 96 → 100, Accesibilidad 100 se mantiene. El blog y las fichas de cursos no se modificaron (comprobado con `git diff`).

## 2. Tabla de estado por página

| Ruta | Intención | Keyword principal | Secundarias | Title | Meta description | Schema | Imágenes añadidas | Estado | Pendientes |
|---|---|---|---|---|---|---|---|---|---|
| `/` | Navegacional (marca) + orientación general | donde aprender | dondeaprender, dónde aprender gratis, aprender IA y programación en español, dónde aprender tecnología, guía para aprender programación | Dónde aprender gratis o con cursos online \| dondeaprender | ¿Dónde aprender lo que te interesa? Sitios gratuitos según tu objetivo: estudios, trabajo, idiomas, IA o emprender, con opciones del Perú y guías para empezar. | Organization, WebSite, WebPage, FAQPage | Ilustración hero (LCP, `fetchpriority="high"`), OG general | Completo e indexable | Sustituir tarjetas de demostración por contenido real |
| `/categorias` | Informativa: elegir área | qué aprender en tecnología | IA o programación qué aprender primero, diferencia entre IA y programación | Qué aprender en tecnología: IA o programación \| dondeaprender | Compara inteligencia artificial y programación: qué estudia cada área, para qué sirve y cuál conviene aprender primero según tu objetivo. | CollectionPage, BreadcrumbList | Ilustraciones en tarjetas, OG propia | Completo e indexable (antes ya indexable, sin contenido) | — |
| `/categoria/inteligencia-artificial` | Informativa: empezar en IA | aprender inteligencia artificial desde cero | qué es la inteligencia artificial, IA generativa, aprendizaje automático, cómo empezar en IA, IA sin programar | Aprender inteligencia artificial desde cero \| dondeaprender | Qué es la inteligencia artificial, conceptos clave (aprendizaje automático, IA generativa, LLM) y una ruta en cuatro etapas para aprender IA desde cero. | CollectionPage, BreadcrumbList, FAQPage | Ilustración cabecera (LCP), OG propia | Completo; pasa de `noindex` a indexable | Añadir cursos y artículos reales |
| `/categoria/programacion` | Informativa: empezar a programar | aprender programación desde cero | qué lenguaje de programación aprender primero, Python o JavaScript, qué es programar | Aprender programación desde cero \| dondeaprender | Qué es programar, conceptos básicos, qué lenguaje aprender primero (Python, JavaScript o SQL) según tu objetivo y una ruta práctica para empezar desde cero. | CollectionPage, BreadcrumbList, FAQPage | Ilustración cabecera (LCP), OG propia | Completo; pasa de `noindex` a indexable | Añadir cursos y artículos reales |
| `/cursos` | Comercial-investigación | cursos de inteligencia artificial y programación | cómo elegir un curso online, cursos de IA, cursos de programación, curso gratis o de pago, certificados | Cursos de IA y programación: cómo elegirlos \| dondeaprender | Cómo elegir un curso online de inteligencia artificial o programación: criterios para comparar temario, nivel, prácticas, precio y certificados antes de inscribirte. | CollectionPage, BreadcrumbList, FAQPage | Ilustración cabecera (LCP), OG propia | Completo; pasa de `noindex` a indexable. Las URLs con `?q=`/`?categoria=` siguen `noindex` con canonical a `/cursos` | Fichas reales de cursos |
| `/informacion/sobre-nosotros` | Navegacional / confianza | qué es dondeaprender | criterios editoriales, cómo se financia | Sobre dondeaprender: propósito, criterios y financiación | Qué es dondeaprender, por qué existe, a quién ayuda, qué criterios editoriales sigue y cómo se financia. Un proyecto nuevo, independiente y transparente. | AboutPage, Organization, BreadcrumbList | Ilustración (LCP), OG propia | Completo e indexable | — |
| `/informacion/contacto` | Navegacional | contacto dondeaprender | — | Contacto \| dondeaprender | Cómo contactar con dondeaprender: correo para avisar de errores, consultas sobre afiliados o ejercer tus derechos sobre datos personales. | ContactPage, BreadcrumbList | OG general | Completo e indexable | Anunciar redes cuando existan |
| `/informacion/privacidad` | Legal | política de privacidad | Ley 29733 | Política de privacidad \| dondeaprender | Qué datos personales trata dondeaprender, con qué finalidad, con quién se comparten y cómo ejercer tus derechos según la Ley N.º 29733… | WebPage, BreadcrumbList | OG general | Completo e indexable | Actualizar al activar GA4; revisión legal |
| `/informacion/cookies` | Legal | política de cookies | — | Política de cookies \| dondeaprender | Qué cookies y almacenamiento local usa dondeaprender, cuáles están previstos (Google Analytics 4), las cookies de plataformas de afiliados y cómo gestionarlos. | WebPage, BreadcrumbList | OG general | Completo e indexable | Banner de consentimiento antes de GA4 |
| `/informacion/terminos` | Legal | términos y condiciones | — | Términos y condiciones \| dondeaprender | Condiciones de uso de dondeaprender.com: carácter informativo del contenido, enlaces a terceros, propiedad intelectual y limitación de responsabilidad. | WebPage, BreadcrumbList | OG general | Completo e indexable | Revisión legal |
| `/informacion/afiliados` | Legal / confianza | aviso de afiliados | enlace de afiliado, comisión | Aviso de afiliados \| dondeaprender | Qué es un enlace de afiliado, cómo puede recibir dondeaprender una comisión sin costo adicional para ti, qué plataformas se usarán… | WebPage, BreadcrumbList | OG general | Completo e indexable | Actualizar al activar programas |
| 404 | — | — | — | Página no encontrada \| dondeaprender | — | — (noindex) | — | Rediseñada con enlaces útiles; `dist/404.html` generado | Configurar respuesta 404 real en Render (ver §6) |

Todas las páginas del alcance tienen un solo H1, `lang="es"`, canonical absoluto con `https://dondeaprender.com` y Open Graph/Twitter Cards completos. Comprobado en el HTML generado con `node scripts/validar-seo.mjs`.

**Anticanibalización:** Inicio apunta a la marca; `/categorias` a la decisión entre áreas («qué aprender»); cada categoría a «aprender X desde cero»; `/cursos` a «cursos de X» y «cómo elegir un curso». Las FAQ no se repiten entre páginas. Las búsquedas informativas de cola larga («qué es un prompt», «mejores cursos de Python gratis», etc.) se dejan para el blog.

**Sobre la investigación de palabras clave:** no hay acceso a herramientas de volumen (Keyword Planner, Search Console del dominio sin datos). Las keywords se eligieron por análisis de intención y de los resultados que muestra hoy Google para esas búsquedas (en los que dominan guías de academias y la orientación sobre «qué lenguaje aprender primero»; en Perú aparecen además iniciativas públicas gratuitas de formación en IA). Validar volúmenes con Search Console tras 2-3 meses de datos.

## 3. Auditoría inicial (resumen)

| Aspecto | Hallazgo | Gravedad |
|---|---|---|
| Renderizado | SPA pura (Vite + React 19 + React Router 7). HTML inicial vacío; contenido y metadatos solo tras ejecutar JS | Alta |
| Metadatos | `title` y `description` estáticos y genéricos en el HTML inicial; por ruta solo en cliente. Sin Open Graph de imagen ni Twitter `summary_large_image` | Alta |
| Indexación | `noindex` (vía JS) en `/cursos`, categorías y legales; poner/quitar `noindex` con JS no es fiable según Google | Alta |
| Contenido | Textos de «demostración», *lorem ipsum* en las páginas legales; sin propósito ni criterios explicados | Alta |
| Sitemap | Solo `/` y `/categorias` | Media |
| robots.txt | Correcto (`Allow: /` + Sitemap) | OK |
| Datos estructurados | Solo `WebSite` en Inicio (inyectado por JS) y `BreadcrumbList` en fichas de curso | Media |
| Imágenes | Fotos de Unsplash enlazadas (en tarjetas de demostración) sin `width`/`height`; sin imágenes propias ni OG | Media |
| 404 | Las URLs inexistentes devuelven 200 (regla de reescritura de Render) — *soft 404* | Media |
| HTTPS / www | HTTPS correcto; `http://` y `www` redirigen 301 a `https://dondeaprender.com/` | OK |
| Cookies | El sitio no establece cookies; solo `localStorage` (`dondeaprender-theme`). Carga Google Fonts e imágenes de Unsplash (terceros) | Informativo |
| Core Web Vitals (Lighthouse móvil local, antes) | Inicio: Perf 99 · LCP 1,7 s · CLS 0,001. `/cursos`: Perf 92 · LCP 3,1 s. Categoría IA: Perf 81 · LCP 3,0 s · CLS 0,25 | — |

## 4. Cambios técnicos realizados

1. **Prerenderizado (SSG) sin dependencias nuevas** — `src/entry-server.jsx` + `scripts/prerender.mjs`. `npm run build` ahora ejecuta: build del cliente → build SSR → generación de `dist/<ruta>/index.html` para cada ruta (22 + `404.html`). Las rutas salen de `contentService`, así que al eliminar o añadir cursos/artículos se regeneran solas.
2. **Hidratación segura** — `src/main.jsx` hidrata solo si la ruta pedida coincide con la prerenderizada (`data-prerendered-path`); en otro caso (URL inexistente servida con `index.html`) renderiza desde cero y muestra la 404. Sin errores de hidratación en consola (comprobado).
3. **Modo oscuro sin parpadeo** — script en línea en `index.html` aplica el tema guardado antes de pintar; `ThemeContext` arranca en claro (igual que el HTML) y sincroniza tras hidratar. Funcionalidad y clave de almacenamiento sin cambios.
4. **Metadatos por ruta** — `src/seo/head.js` (función pura usada en build y en cliente) y `usePageMeta` (firma compatible con las páginas del blog y de cursos, que no se tocaron). Robots `index, follow, max-image-preview:large` o `noindex, follow`.
5. **JSON-LD** en un `@graph` por página: Organization (nombre, URL, logo, email y `sameAs` con Instagram), WebSite, WebPage/CollectionPage/AboutPage/ContactPage, BreadcrumbList (con migas visibles) y FAQPage donde hay FAQ visibles. Sin Course, ItemList ni Person. Validado con `JSON.parse` en el HTML generado y con los tests.
6. **Sitemap** — incluye las 11 páginas editoriales; blog y fichas de curso siguen la lógica existente (solo si `isDemo: false`; `/blog` solo con artículos publicados).
7. **Estados vacíos** — Inicio, `/cursos` y categorías muestran mensajes útiles con enlace cuando no hay cursos ni artículos. Probado vaciando temporalmente `contentService` (build y validación correctos) y restaurado después.
8. **Contenido editorial** separado de los datos (`src/content/editorial.js`), listo para que cursos/artículos vengan de Supabase sin tocar textos. Componentes nuevos: `RichText`, `Faq`, `Breadcrumbs`, `EmptyState`, `Illustration`.
9. **Pie de página** con navegación rastreable, aviso breve de afiliados y correo de contacto.
10. **Herramientas de verificación**: `npm test` (5 tests), `scripts/validar-seo.mjs` (metadatos, H1, JSON-LD, imágenes, enlaces internos, sitemap, robots) y `scripts/servir-dist.mjs` (servidor que imita Render, con gzip y opción `--404`).

### Validación

- Build sin errores ni warnings. Tests: 5/5. Validador: sin problemas.
- Enlaces internos de todo `dist/` sin 404. Sitemap: todas sus URLs tienen HTML.
- Revisado en navegador: escritorio, móvil (375 px), modo claro y oscuro, 404 en URL inexistente, sin mensajes en consola.
- `git diff` sin cambios en `src/pages/Blog.jsx`, `src/pages/Article.jsx`, `src/pages/CourseDetail.jsx`, `src/components/blog/*`, `src/components/courses/*` ni `src/data/mock/content.js`.

**Lighthouse móvil (local, mismo equipo; antes con `vite preview`, después con `scripts/servir-dist.mjs`, ambos con compresión):**

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| Inicio antes → después | 99 → 91 | 100 → 100 | 96 → 100 | 100 → 100 | 1,7 s → 2,7 s | 0,001 → 0,059 |
| `/cursos` antes → después | 92 → 98 | 100 → 100 | 96 → 100 | 66 → 100 | 3,1 s → 2,0 s | 0,001 → 0,01 |
| Categoría IA antes → después | 81 → 92 | 100 → 100 | 96 → 100 | 66 → 100 | 3,0 s → 2,7 s | 0,25 → 0,001 |

Inicio pierde algo de rendimiento porque ahora tiene mucho más contenido real, una ilustración como LCP y el HTML completo (antes el LCP era un H1 corto). El LCP de 2,7 s se debe casi todo al CSS de Google Fonts, que bloquea el renderizado (≈0,9 s). El CLS de 0,059 está dentro del umbral «bueno» (≤ 0,1) y viene del cambio de tipografía. Mejora recomendada: alojar las fuentes en el propio sitio (`@fontsource` o archivos WOFF2 en `public/`) con `preload`, que además evita enviar la IP de los visitantes a Google.

## 5. Investigación y fuentes consultadas

**Prácticas vigentes**
- Google: los AI Overviews y AI Mode no exigen optimización especial ni archivos nuevos; basta con que la página esté indexada y pueda mostrarse con fragmento — [Optimizing your website for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) (la antigua página «AI features and your website» redirige ahí).
- Contenido útil y centrado en las personas; E-E-A-T con la confianza como factor principal; explicar «quién, cómo y por qué» — [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content). Aplicado: página «Sobre nosotros» con propósito, criterios y aviso sobre el uso de IA en la redacción.
- IA generativa en contenido: permitida si aporta valor y se revisa; el contenido masivo sin valor es spam — [Using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content).
- JavaScript SEO: el prerenderizado o el renderizado en servidor siguen siendo recomendables; cambiar `noindex` con JS puede no funcionar; el canonical se define mejor en el HTML — [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).
- Organization (sin propiedades obligatorias, logo ≥ 112 px, mismo nombre que el sitio) — [Organization](https://developers.google.com/search/docs/appearance/structured-data/organization); nombre del sitio con `WebSite` en la portada — [Site names](https://developers.google.com/search/docs/appearance/site-names).
- Imágenes: `<img>` con `alt` útil, nombres de archivo descriptivos, `og:image` como imagen preferida — [Image SEO](https://developers.google.com/search/docs/appearance/google-images).
- Enlaces de afiliado: `rel="sponsored"` — [Qualify outbound links](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links).
- Core Web Vitals: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 (INP sustituyó a FID en 2024) — [web.dev/vitals](https://web.dev/articles/vitals); no aplicar `lazy` a la imagen LCP y usar `fetchpriority="high"` — [lazy loading](https://web.dev/articles/browser-level-image-lazy-loading), [Fetch Priority](https://web.dev/articles/fetch-priority); WebP frente a JPEG/PNG — [serve images in WebP](https://web.dev/articles/serve-images-webp).

**Obsoleto o a evitar**
- **Resultados enriquecidos de FAQ:** según el registro de cambios de Search Central, Google dejó de mostrarlos en mayo de 2026 y retiró su documentación en junio de 2026 ([registro de cambios](https://developers.google.com/search/updates/search_docs_updates)). `FAQPage` se mantiene solo por su valor semántico y porque las FAQ son visibles; no se esperan resultados enriquecidos.
- **FID** como métrica (sustituida por INP).
- **llms.txt:** no se ha creado. La guía oficial de Google indica que no hacen falta archivos de texto para IA, Markdown ni marcado especial y que Google Search los ignora ([guía de IA de Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)). John Mueller (Google) también ha dicho públicamente que ningún sistema de IA lo usa para decidir qué sitios mostrar ([Search Engine Roundtable](https://www.seroundtable.com/google-llms-txt-39607.html)). No hay evidencia documentada de beneficio para un sitio como este; lo que sí ayuda (contenido en el HTML inicial, estructura clara, definiciones directas, identidad del sitio) ya está implementado.
- **Bing Webmaster Guidelines:** la página oficial no devolvió contenido legible a la herramienta de consulta, así que no se cita como fuente leída. Recomendación práctica: dar de alta el sitio en Bing Webmaster Tools (§7).

**Legal (Perú)**
- Ley N.º 29733 y su nuevo reglamento (D. S. N.º 016-2024-JUS, publicado el 30/11/2024): confirmado en [El Peruano](https://www.elperuano.pe/noticia/258993-proteccion-de-datos-personales-ejecutivo-aprueba-nuevo-reglamento-de-la-ley-n-29733) (evaluaciones de impacto, notificación de incidentes, oficial de datos personales). **No se pudo leer el texto oficial** de la ley ni del reglamento: gob.pe y el portal del Congreso rechazaron o no respondieron a las consultas automáticas. Las páginas legales se redactaron con los elementos básicos ampliamente conocidos de la ley (responsable, finalidades, destinatarios, transferencias internacionales, derechos de acceso, rectificación, cancelación y oposición, y reclamación ante la Autoridad Nacional de Protección de Datos Personales). **Deben revisarse con un profesional antes de darlas por definitivas**, en especial frente al texto del reglamento de 2024.
- Cookies de GA4 (`_ga` y `_ga_<id>`, 2 años por defecto) — [Google Analytics, uso de cookies](https://support.google.com/analytics/answer/11397207?hl=es).

## 6. Plataformas de afiliados y requisitos de divulgación

| Plataforma | Estado verificado (20/12/2026) | Fuente |
|---|---|---|
| **Hotmart** | Programa de afiliados activo, alta gratuita; la comisión la fija cada productor | [hotmart.com/es/afiliados](https://hotmart.com/es/afiliados) |
| **Coursera** | Programa activo, gestionado en Impact | [coursera.org/about/affiliates](https://www.coursera.org/about/affiliates) |
| **Domestika** | Programa activo, gestionado en Impact | [domestika.org/es/affiliates](https://www.domestika.org/es/affiliates) |
| Udemy | **No confirmado**: la página oficial devolvió 403 a la consulta. No se menciona en el sitio. Nota: Coursera y Udemy son una sola empresa desde mayo de 2026, aunque siguen siendo plataformas separadas ([blog de Coursera](https://blog.coursera.org/how-the-coursera-and-udemy-combination-will-impact-coursera-learners/)) | — |
| Platzi | **No confirmado**: `/afiliados` redirige a un grupo de Telegram y `/referidos` requiere sesión. No se menciona | — |

**Requisitos y buenas prácticas aplicados**
- Términos de Hotmart ([versión del 21/09/2026](https://hotmart.com/es/legal/terminos-de-uso)): no presentarse como «vendedor de Hotmart», no prometer ingresos o resultados, no hacer spam ni promoción engañosa, no comprar con el propio enlace y no usar la marca o el logo de Hotmart para anunciar. El sitio cumple: no usa logos de plataformas, el aviso aclara que nombrarlas no implica alianza y no promete resultados.
- FTC (referencia internacional de buenas prácticas): divulgación clara y visible, **junto al enlace**, no solo en una página aparte ([Disclosures 101](https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers), [Endorsement Guides FAQ](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking)). Aplicado: aviso breve encima de los listados de cursos, en el pie de cada página y página completa en `/informacion/afiliados`.
- **Cuando se añadan los enlaces:** indicar «Enlace de afiliado» junto a cada botón, usar `rel="sponsored noopener"` y `target="_blank"`, y no enmascarar los enlaces.

## 7. Lo que no puede resolverse desde el código

1. **Render — 404 real:** hoy la regla `/* → /index.html` hace que las URLs inexistentes respondan 200 (*soft 404*); el contenido de la 404 sí se muestra. Opciones: (a) cambiar la regla de reescritura a `/* → /404.html`. Como todas las rutas conocidas tienen su propio HTML, solo las desconocidas caerían ahí. Una reescritura normalmente responde 200, así que comprueba el código con `curl -I` después del cambio; (b) migrar a un hosting que sirva `404.html` con estado 404 (Cloudflare Pages, Netlify o similar). Si en el futuro hay rutas dinámicas (Supabase) que no se prerendericen, mantén la reescritura a `index.html`.
   **Actualización del 27/12/2026:** las URLs sin barra final (`/categorias`) también reciben el HTML de la portada, con `index` y canonical a `/`, y Search Console ya registra impresiones para algunas. Reglas propuestas en Render, en este orden y todas de tipo *Rewrite* (sin probar en producción):
   - `/categorias` → `/categorias/index.html`
   - `/cursos` → `/cursos/index.html`
   - `/blog` → `/blog/index.html`
   - `/blog/:slug` → `/blog/:slug/index.html`
   - `/categoria/:slug` → `/categoria/:slug/index.html`
   - `/informacion/:slug` → `/informacion/:slug/index.html`
   - `/curso/:slug` → `/curso/:slug/index.html`
   - `/*` → `/404.html` (sustituye a `/* → /index.html`)
2. **Google Search Console:** verificar la propiedad de dominio (registro DNS TXT), enviar `https://dondeaprender.com/sitemap.xml` y solicitar la indexación de las 11 URLs. Revisar «Páginas» y la inspección de URL a las 1-2 semanas.
3. **Bing Webmaster Tools:** importar desde Search Console y enviar el sitemap. Opcional: IndexNow.
4. **Google Analytics 4:** crear la propiedad y el flujo web. Antes de activarlo: añadir un banner de consentimiento (por ejemplo, Consent Mode v2 con una CMP), actualizar `/informacion/privacidad` y `/informacion/cookies` con el ID y la fecha, y cargar GA4 solo tras el consentimiento.
5. **Correo `contacto@dondeaprender.com`:** se usa en Contacto, Privacidad, Términos, Afiliados, pie y JSON-LD. Comprueba que recibe correo y responde a tiempo. Para las solicitudes de derechos ARCO, la ley fija plazos de respuesta. Sin este correo, el sitio no tendría un canal para ejercer derechos sobre datos personales, que la ley exige.
6. **Redes sociales:** Instagram (@donde_aprender) ya está enlazado. Si creas otros perfiles, añádelos en `src/content/editorial.js` (Contacto) y como `sameAs` en `organizationNode()` (`src/seo/head.js`).
7. **Afiliados:** solicitar el alta en Hotmart, y si se quiere en Coursera y Domestika, a través de Impact. Actualizar la sección «Situación actual» del aviso de afiliados.
8. **Revisión legal profesional** de privacidad, cookies y términos (estos textos no sustituyen el asesoramiento legal), y valorar la inscripción del banco de datos ante la ANPD si se llegan a recopilar datos (newsletter, formularios).
9. **Validación externa:** pasar 2-3 URLs por la [Prueba de resultados enriquecidos](https://search.google.com/test/rich-results) y el [Schema Markup Validator](https://validator.schema.org/) tras el despliegue (desde aquí se validó la sintaxis, no se usó la herramienta en línea), y por las herramientas de depuración de Open Graph de las redes que se usen.

## 8. Riesgo de las páginas de demostración

Las fichas `/curso/*` y los artículos `/blog/*` contienen *lorem ipsum*. Antes ya llevaban `noindex`, pero inyectado con JavaScript, algo que Google no garantiza. **Ahora el `noindex, follow` va en el HTML prerenderizado**, que es la forma fiable, y no están en el sitemap. Riesgos restantes: (1) las tarjetas de demostración (con valoraciones, horas y precios ficticios, marcadas «Datos de demostración») aparecen en páginas indexables (Inicio, `/cursos`, categorías); (2) las fotos de Unsplash se cargan desde un tercero. Hasta eliminarlas: mantener el `noindex`, no enlazarlas desde fuera y retirarlas cuanto antes. Al quitarlas, los estados vacíos ya implementados se activan solos. Si se eliminan las URLs, que respondan 404/410 (no redirigirlas a la portada).

## 9. Recomendaciones para el contenido real

**Cursos**
- En cada ficha: título, plataforma, nivel, idioma, duración aproximada, fecha de revisión, a quién se dirige, temario resumido, pros y contras propios, precio orientativo con fecha (o «consultar en la plataforma») y enlace marcado como afiliado.
- **Schema:** `Course` con `name`, `description` y `provider` (la plataforma o el creador como `Organization`) más `BreadcrumbList`. Para optar al resultado enriquecido de lista de cursos de Google, ver la documentación vigente de «Course info» (exige `offers`, `hasCourseInstance` y otros datos que deben ser visibles). Si la ficha es un análisis, puede añadirse `Review` con `author` como `Organization` (dondeaprender): Google no muestra estrellas en reseñas que una organización hace de sí misma ni en las que no sean genuinas, así que nada de valoraciones inventadas.
- Publicar con `isDemo: false` solo con contenido completo; la ficha entrará sola en el sitemap y en el prerenderizado.
- Evaluar `ItemList` en `/cursos` cuando haya fichas reales (opcional).

**Blog (evitar canibalización)**
- Cola larga informativa y comparativa que las páginas principales no cubren: «qué es un prompt y cómo escribirlo», «Python vs JavaScript para principiantes», «cursos gratis de IA en español», «cómo usar IA para estudiar», «hoja de ruta para aprender Python», «cursos de IA en Perú gratuitos (programas públicos)», reseñas individuales, etc.
- No crear artículos que apunten a «aprender inteligencia artificial desde cero», «aprender programación desde cero» o «cómo elegir un curso online»: deben enlazar a esas páginas pilar con anclas descriptivas.
- `Article`/`BlogPosting` con `author` = Organization dondeaprender, `datePublished`/`dateModified` reales e imagen propia de 1200 px de ancho o más.

## 10. Revisar y fusionar la rama

```bash
cd /home/josue/dondeaprender
git checkout seo-contenido-imagenes
npm install            # no hay dependencias nuevas
npm run build          # build + prerenderizado de todas las rutas
npm test               # tests de SEO
node scripts/validar-seo.mjs
node scripts/servir-dist.mjs 4174   # abrir http://localhost:4174 (imita Render)
git diff main --stat
git diff main -- src/pages/Blog.jsx src/pages/Article.jsx src/pages/CourseDetail.jsx src/components/blog src/components/courses src/data   # debe salir vacío
```

Para fusionar: `git checkout main && git merge --no-ff seo-contenido-imagenes`, y luego `git push` cuando decidas desplegar. **En Render no hay que cambiar el comando de build** (`npm run build` ya incluye el prerenderizado) ni la carpeta publicada (`dist`). Tras desplegar, comprueba con `curl -s https://dondeaprender.com/cursos | grep '<h1'` que el contenido llega en el HTML.
