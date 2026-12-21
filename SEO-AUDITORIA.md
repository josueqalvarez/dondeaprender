> **Nota (20/12/2026):** este documento es la auditoría anterior. El estado actual, los cambios aplicados y las recomendaciones vigentes están en [`docs/informe-seo.md`](docs/informe-seo.md).

# Auditoría y estrategia SEO: dondeaprender.com

Fecha de investigación y diagnóstico: 17 de diciembre de 2026. La auditoría distingue el repositorio local de la versión pública comprobada ese día. Las recomendaciones de palabras clave son hipótesis editoriales: no se dispone de volúmenes verificables, datos de Search Console ni un país objetivo.

## 1. Resumen y prioridades iniciales

### CRÍTICO

- **Acceso directo a rutas:** el dominio público devolvió HTTP 404 para `/blog`, `/categorias` y `/categoria/programacion`, aunque React permite navegar entre ellas en el cliente. El encabezado público identifica infraestructura de Render; se necesita configurar el rewrite descrito más abajo y verificarlo después del despliegue. Una regla genérica resuelve el acceso directo, pero hace que las URLs inexistentes devuelvan 200: se necesita servidor o renderizado previo con gestión de errores para un 404 real.
- **Contenido de prueba:** el repositorio contiene cuatro artículos y seis cursos ficticios, con texto de relleno y datos de ejemplo; también hay textos incompletos en inicio, categorías y páginas informativas. El usuario advierte de artículos copiados usados como demostración. En esta versión del repositorio solo se encontraron los registros de ejemplo indicados abajo y un cuerpo común de relleno; no es posible verificar origen o derechos de textos no presentes.
- **Publicación responsable:** no se deben presentar copias ni ejemplos como análisis o artículos originales. `noindex` es una instrucción para buscadores, no restringe el acceso público ni sustituye una revisión de derechos o la eliminación de contenido no autorizado.

### ALTO

- **Renderizado:** React 19, React Router 7 y Vite generan una SPA. El HTML inicial público contiene el contenedor vacío y metadatos genéricos; Google puede renderizar JavaScript, pero existe una fase adicional y otros rastreadores pueden no ejecutarlo. Metadatos de cliente y tarjetas sociales no equivalen a HTML generado en el servidor.
- **Metadatos iniciales:** antes de los cambios, solo se actualizaban el título y una descripción generalmente idéntica de relleno. No había canonical, Open Graph, Twitter Cards ni reglas `noindex` para ejemplos y errores.
- **Descubrimiento:** no existían `sitemap.xml` ni `robots.txt` propios en el repositorio. El sitemap público devolvió 404. El `robots.txt` público devolvió 200 con comentarios de la infraestructura, sin sitemap anunciado; comprobar de nuevo tras desplegar, ya que el proveedor puede modificar la respuesta.
- **Confianza:** no hay autoría verificable, criterios de revisión de cursos, información real de la organización ni textos legales completos. No fabricar estas señales.

### MEDIO

- **Datos estructurados:** no había JSON-LD. No se debe declarar `Course`, `Article`, `BlogPosting`, `Person` u `Organization` con datos de ejemplo o no verificados. Las migas visibles solo existían en las fichas de cursos.
- **Imágenes y rendimiento:** fotografías remotas de Unsplash y fuentes externas; tarjetas con carga diferida y proporción definida por CSS, imágenes principales con `alt` descriptivo y tarjetas decorativas con `alt=""`. Sin mediciones reales de campo no se puede afirmar que se cumplan los Core Web Vitals. Verificar licencias y disponibilidad de imágenes.
- **URLs y enlaces:** enlaces React Router usan `<a href>` y rutas legibles. Los filtros del catálogo producen parámetros; conviene canonical al catálogo y `noindex` para resultados filtrados. No se han comprobado enlaces de una base de datos futura ni el índice real de Google.
- **Responsive y accesibilidad:** existen estilos adaptables, enlace para saltar al contenido, etiquetas en controles y navegación semántica. Falta una auditoría exhaustiva con teclado, lectores de pantalla y dispositivos reales.

### BAJO

- No hay imagen social específica de marca. Las fichas utilizan su imagen de ejemplo como imagen social; las demás páginas no inventan una imagen.
- Evitar fijar `lastmod`, fechas de actualización, valoraciones, precios, autoría o proveedores sin datos reales verificables.

## 2. Inventario funcional y de contenido

- `/`: inicio y enlaces hacia categorías, cursos y blog.
- `/categorias`: directorio de las dos categorías.
- `/categoria/:slug`: categoría, con cursos y artículos relacionados. Slugs: `inteligencia-artificial` y `programacion`.
- `/cursos`: catálogo con búsqueda, filtros y orden; `/curso/:slug`: ficha individual.
- `/blog`: listado; `/blog/:slug`: artículo individual.
- `/informacion/:slug`: `sobre-nosotros`, `contacto`, `privacidad`, `cookies`, `terminos` y `afiliados`.
- Cualquier otra ruta muestra una página de error en React. El estado HTTP depende del servidor.
- `Header` contiene enlaces principales y submenú de categorías; `Footer` enlaza las páginas informativas. `CourseCard`, `ArticleCard` y `SectionHeading` se reutilizan en distintas páginas. Las rutas están en `src/App.jsx`; los datos síncronos de demostración, en `src/data/mock/content.js`, se acceden mediante `contentService`.

### Artículos actuales: todos de demostración

| Ruta | Categoría | Estado |
|---|---|---|
| `/blog/lorem-ipsum-dolor-sit-amet` | IA | Ejemplo, no original verificado |
| `/blog/duis-aute-irure-dolor` | Programación | Ejemplo, no original verificado |
| `/blog/sed-ut-perspiciatis` | IA | Ejemplo, no original verificado |
| `/blog/neque-porro-quisquam` | Programación | Ejemplo, no original verificado |

Los cuatro comparten cuerpo de relleno; fechas y extractos son datos de demostración. No se ha reproducido ningún artículo externo en este informe.

### Cursos actuales: todos de demostración

`/curso/lorem-ipsum-dolor-sit-amet`, `/curso/adipiscing-elit-sed-do-eiusmod`, `/curso/incididunt-ut-labore-et-dolore`, `/curso/aliqua-ut-enim-ad-minim`, `/curso/quis-nostrud-exercitation` y `/curso/nisi-ut-aliquip-ex-ea`. Títulos, puntuaciones, precios, duración, niveles y textos son ejemplos y no prueban la existencia de cursos reales.

## 3. Estrategia por página

Los títulos y descripciones futuros son propuestas editoriales, no garantías de visualización: Google puede elegir otros textos. Mantener el dominio `https://dondeaprender.com` y las rutas actuales salvo que exista una razón editorial; no renombrar slugs sin redirecciones 301. `H2/H3` propuestos requieren contenido real antes de añadirse. El sufijo `| dondeaprender.com` se agrega automáticamente a los títulos.

| Página y URL | Objetivo, intención y términos principales/secundarios | Título SEO y H1 propuestos | Descripción propuesta | Estructura, enlaces y datos |
|---|---|---|---|---|
| Inicio `/` | Navegacional y descubrimiento: **aprender tecnología**; cursos de tecnología, recursos educativos. | Title: `Cursos y artículos de tecnología`; H1: `Aprende sobre tecnología con dondeaprender.com`. | `Explora la demostración de dondeaprender.com, con categorías, cursos y artículos de tecnología.` | H2: categorías, ejemplos de cursos y artículos; H3: cada tarjeta. Enlaces a categorías, catálogo y blog. `WebSite` con nombre y URL reales. Sustituir ejemplos al lanzar. |
| Categorías `/categorias` | Exploración: **categorías de tecnología**; temas de aprendizaje. | Title: `Categorías de tecnología`; H1: `Categorías`. | `Explora las categorías de inteligencia artificial y programación de dondeaprender.com.` | H2: IA y Programación; H3 opcionales para subtemas cuando existan. Enlaces a cada categoría. `WebPage` opcional cuando aporte valor; no implementado. |
| IA `/categoria/inteligencia-artificial` | Descubrimiento temático: **aprender inteligencia artificial**; cursos de IA, herramientas de IA. | Title/H1: `Inteligencia Artificial`. | `Explora cursos y artículos sobre inteligencia artificial.` | H2: cursos de IA, artículos relacionados; H3: títulos individuales. Enlaces a contenido real de IA y catálogo. Considerar migas visibles y `BreadcrumbList`. Actualmente `noindex`. |
| Programación `/categoria/programacion` | Descubrimiento temático: **aprender programación**; cursos de programación, desarrollo web. | Title/H1: `Programación`. | `Explora cursos y artículos sobre programación.` | H2: cursos de programación, artículos relacionados; H3: títulos individuales. Enlaces a guías y cursos reales. Considerar migas visibles y `BreadcrumbList`. Actualmente `noindex`. |
| Catálogo `/cursos` | Investigación comercial: **catálogo de cursos de tecnología**; cursos de IA y programación. | Title/H1: `Catálogo de cursos`. | Durante la demostración: `Explora el catálogo de demostración de cursos de inteligencia artificial y programación.` | H2: fichas; H3: características verificadas cuando existan. Enlaces a cada curso y categorías. `Course` solo con datos válidos y criterios de Google. Actualmente `noindex`; parámetros de búsqueda y categoría también. |
| Blog `/blog` | Descubrimiento editorial: **blog de tecnología**; artículos de IA y programación. | Title: `Blog de tecnología`; H1: `Blog`. | Durante la demostración: `Explora los artículos de demostración sobre inteligencia artificial y programación.` | H2: títulos de artículos; H3: subtemas solo si hay secciones reales. Enlaces a artículos y categorías. No marcar el listado como artículo. Actualmente `noindex`. |
| Artículo `/blog/:slug` | Informacional específica por artículo; asignar una consulta distinta a cada pieza y variantes relacionadas. | Title y H1: título real y específico del artículo. | Extracto único y fiel al contenido revisado. | H2: respuesta, conceptos, pasos, límites y recursos; H3: ejemplos concretos. Enlaces a categoría, guía relacionada y curso pertinente. `BlogPosting` solo para artículo real con fechas, autor y demás datos comprobables. Los cuatro ejemplos son `noindex`. |
| Ficha `/curso/:slug` | Investigación comercial: **nombre real del curso + análisis**; nivel, temario, precio o alternativas solo si son verificables. | Title/H1: nombre real y descriptivo. | Resumen propio verificable del contenido y destinatario. | H2: descripción, aprendizaje, público, temario y evaluación; H3: módulos y pros/contras. Enlaces a catálogo, categoría y artículos útiles; migas visibles y `BreadcrumbList`. `Course` únicamente si cumple definición y requisitos aplicables. Ejemplos `noindex`. |
| `/informacion/sobre-nosotros` | Navegacional: **sobre dondeaprender.com**. | Title/H1: `Sobre nosotros`. | Propuesta: `Conoce el proyecto, su propósito y sus criterios editoriales.` | H2: propósito y equipo; H3: experiencia y metodología real. Enlaces a contacto y afiliados. `Organization` o `Person` solo tras verificar identidad. Actualmente `noindex`. |
| `/informacion/contacto` | Navegacional: **contacto dondeaprender.com**. | Title/H1: `Contacto`. | Propuesta: `Consulta los canales de contacto de dondeaprender.com.` | H2: canales y alcance; H3 según necesidades reales. Enlace desde pie y sobre nosotros. No inventar correo ni teléfono. Actualmente `noindex`. |
| `/informacion/privacidad` | Informacional/legal: **política de privacidad dondeaprender.com**. | Title/H1: `Política de privacidad`. | Propuesta: `Información sobre el tratamiento de datos personales en dondeaprender.com.` | H2: responsable, datos, finalidades y derechos; H3 según texto jurídico real. Enlaces a cookies y contacto. Actualmente `noindex`. |
| `/informacion/cookies` | Informacional/legal: **política de cookies dondeaprender.com**. | Title/H1: `Política de cookies`. | Propuesta: `Información sobre las cookies utilizadas en dondeaprender.com.` | H2: tipos, finalidades y configuración; H3 por proveedor cuando aplique. Enlaces a privacidad y contacto. Actualmente `noindex`. |
| `/informacion/terminos` | Informacional/legal: **términos y condiciones dondeaprender.com**. | Title/H1: `Términos y condiciones`. | Propuesta: `Consulta los términos de uso de dondeaprender.com.` | H2: uso, responsabilidades y condiciones; H3 según texto real. Enlaces a privacidad y contacto. Actualmente `noindex`. |
| `/informacion/afiliados` | Transparencia: **aviso de afiliados dondeaprender.com**. | Title/H1: `Aviso de afiliados`. | Propuesta: `Conoce cómo se identifican y gestionan los enlaces de afiliados.` | H2: relaciones comerciales y metodología; H3 por programa solo si existe. Enlaces a sobre nosotros y contacto. Actualmente `noindex`. |
| Ruta inexistente | Resolver error, sin objetivo de posicionamiento. | Title/H1: `Página no encontrada`. | `La página solicitada no está disponible.` | Enlace al inicio; `noindex`; responder HTTP 404 real en producción. Sin datos estructurados de entidad. |

Las búsquedas de marca y legales no necesitan competir por palabras clave genéricas. La categoría concentra el tema amplio; el blog responde dudas concretas; el catálogo agrupa opciones; cada ficha se centra en un curso específico. Revisar Search Console tras publicar para detectar solapamientos reales.

## 4. Investigación y calendario editorial

El [Stack Overflow Developer Survey 2026](https://survey.stackoverflow.co/2026/technology) muestra interés y uso de lenguajes, herramientas de IA y automatización entre sus participantes. Es una encuesta de desarrolladores, **no mide búsquedas en español ni volúmenes de Google**. Las siguientes son oportunidades razonables para investigar, no oportunidades comerciales o dificultad demostradas.

| Semana | Palabra clave hipotética y título propuesto | Intención | Estructura original recomendada | Enlaces internos |
|---|---|---|---|---|
| 1 | `inteligencia artificial para principiantes`: **Inteligencia artificial para principiantes: conceptos y primeros pasos** | Informativa | Qué es; ejemplos propios; límites; ruta de aprendizaje; recursos verificados. | Categoría IA; guía de herramientas. |
| 2 | `aprender programación desde cero`: **Cómo empezar a programar desde cero: una ruta práctica** | Informativa | Objetivo; elegir lenguaje; ejercicio propio; práctica; próximos pasos. | Categoría Programación; guías Python y web. |
| 3 | `herramientas de inteligencia artificial para estudiar`: **Cómo evaluar herramientas de IA para estudiar** | Investigación/comparativa | Criterios; pruebas reproducibles; privacidad; errores; tabla basada en pruebas reales. | IA; guía de prompts; cursos relevantes reales. |
| 4 | `python para principiantes`: **Python para principiantes: primer programa y conceptos básicos** | Tutorial | Instalación; primer programa; variables; ejercicios comprobados; errores frecuentes. | Programación; automatización. |
| 5 | `desarrollo web desde cero`: **Desarrollo web desde cero: HTML, CSS y JavaScript** | Tutorial | Función de cada tecnología; pequeña página original; pruebas y accesibilidad. | Programación; guía JavaScript; React. |
| 6 | `como escribir prompts`: **Cómo escribir instrucciones útiles para herramientas de IA** | Informativa/práctica | Objetivo y contexto; ejemplos propios; revisión y límites; privacidad. | IA; herramientas para estudiar. |
| 7 | `javascript para principiantes`: **JavaScript para principiantes: interacción en una página web** | Tutorial | Conceptos; evento; ejemplo probado; depuración; ejercicios. | Desarrollo web; React. |
| 8 | `automatizar tareas con python`: **Automatizar una tarea sencilla con Python: guía práctica** | Tutorial | Problema concreto; preparación; código original probado; errores y seguridad. | Python; Programación. |
| 9 | `react para principiantes`: **Qué es React y cuándo utilizarlo en un proyecto web** | Informativa | Componentes; estado; ejemplo propio; cuándo no usarlo; recursos oficiales. | Desarrollo web; JavaScript. |
| 10 | `comparar cursos de programacion`: **Cómo elegir un curso de programación: criterios de evaluación** | Investigación comercial | Objetivos; temario; docentes; prácticas; precios reales; metodología independiente. | Catálogo y fichas de cursos revisados. |

Validar cada tema en el país y periodo elegido con Search Console (cuando haya datos), [Google Trends](https://support.google.com/trends/answer/4365533?hl=es), inspección manual de resultados y herramientas de palabras clave. Trends proporciona interés relativo normalizado, no volumen absoluto. Registrar fecha, región, intención, competidores y limitaciones antes de priorizar. En comparativas, probar herramientas y documentar fecha, método, criterios, fuentes y posibles afiliaciones; no afirmar experiencia no realizada.

## 5. Qué está implementado

- Metadatos dinámicos comunes, canonical HTTPS, Open Graph y Twitter Cards; ausencia de imágenes sociales inventadas. Títulos y descripciones de fichas de ejemplo identifican su carácter de demostración.
- `noindex, follow` para fichas ficticias, información incompleta, errores, filtros y listados/categorías sin contenido aprobado explícitamente. Las tarjetas y fichas de ejemplo se identifican visualmente. El inicio y el directorio de categorías permanecen indexables.
- Sitemap generado en la compilación desde los datos existentes. Actualmente contiene únicamente `/` y `/categorias`; excluye contenido no publicado y filtros. `robots.txt` permite el rastreo y anuncia el sitemap. El sitemap no garantiza indexación; las páginas `noindex` deben poder rastrearse para que se lea la instrucción.
- JSON-LD `WebSite` para el inicio y `BreadcrumbList` correspondiente a las migas visibles de cursos. No se implementan `Article`, `BlogPosting`, `Course`, `Person` ni `Organization`: faltan datos reales. `WebPage` es opcional, no requisito de posicionamiento.
- Textos generales de navegación y encabezados descriptivos donde eran de relleno; no se han generado artículos, reseñas, autores ni valoraciones reales.
- Los metadatos se agregan en el navegador; `noindex` y canonical dependen de renderizar JavaScript. El servidor todavía no genera HTML por ruta ni 404 real tras el rewrite.

### Archivos modificados o añadidos

- Metadatos y datos: `src/hooks/usePageMeta.js`, `src/seo/site.js`, `src/data/mock/content.js`, `index.html`.
- Páginas: `src/pages/Home.jsx`, `Categories.jsx`, `Category.jsx`, `Catalog.jsx`, `Blog.jsx`, `Article.jsx`, `CourseDetail.jsx`, `Information.jsx`, `NotFound.jsx`.
- Tarjetas: `src/components/blog/ArticleCard.jsx`, `src/components/courses/CourseCard.jsx`.
- Rastreo, pruebas y documentación: `vite.config.js`, `public/robots.txt`, `tests/seo.test.js`, `README.md` y este informe.

### Verificación local

- `npm run build` y `node --test tests/seo.test.js`: correctos; se prueban exclusión de ejemplos, inclusión explícita y canonicals.
- Vista previa compilada: 28 rutas existentes, filtradas e inexistentes comprobadas con navegador; títulos, descripción, canonical, `noindex`, H1, atributos `alt` y JSON-LD básicos. Comprobados también navegación cliente, limpieza de metadatos y submenú móvil.
- Sitemap y robots responden en la vista previa. El servidor de vista previa devuelve 200 también para una ruta inexistente, por lo que `noindex` mitiga el soft 404 pero no sustituye un 404 real.
- No se ha desplegado ni se han validado Search Console, Rich Results Test, métricas de campo o configuración de Render. Las respuestas públicas anteriores al despliegue no prueban el comportamiento posterior.

## 6. Publicación, Supabase y próximos pasos

1. **Render:** en Redirects/Rewrites agregar **Rewrite**, origen `/*`, destino `/index.html`; las rutas de archivos existentes tienen prioridad según la documentación de Render. Comprobar `robots.txt`, `sitemap.xml` y navegación directa después de publicar. Gestionar un HTTP 404 real con infraestructura apropiada, sin asumir que una SPA estática puede decidir el código.
2. Sustituir ejemplos por contenido original y revisado, verificando derechos de todas las imágenes y textos. Añadir información auténtica sobre autores, sitio, contacto, análisis y afiliaciones. Redactar las páginas legales con asesoría apropiada.
3. La bandera `isDemo: false` solo expresa aprobación explícita: **no convierte contenido de relleno en real**. Antes de usarla hay que reemplazar `getDetailContent()` y adaptar cada plantilla a campos reales y revisados. La lógica actual del sitemap consume los datos locales al compilar: con Supabase, generarlo desde registros publicados en el servidor o mediante reconstrucciones fiables; ajustar `contentService`, rutas, controles de publicación y estados de carga/error.
4. Incorporar SSR o prerenderizado con títulos, canonical, robots y contenido correctos en la respuesta inicial, con estados HTTP apropiados. Revisar que bots sociales vean metadatos y que los parámetros canonicen correctamente.
5. Verificar la propiedad en Search Console; inspeccionar URLs individuales, canonical elegida por Google y HTML renderizado; enviar sitemap después del despliegue y revisar páginas no indexadas. Usar Rich Results Test cuando existan datos estructurados reales y elegibles.
6. Medir datos de campo en Search Console/CrUX y pruebas de laboratorio en Lighthouse o PageSpeed Insights. Objetivos de buena experiencia al percentil 75, separados por móvil y escritorio: LCP ≤ 2,5 s; INP ≤ 200 ms; CLS ≤ 0,1. No se dispone aquí de mediciones y una puntuación no garantiza posicionamiento.
7. Supervisar imágenes remotas, tamaño de carga, cambios de diseño, navegación por teclado, contraste y enlaces. Validar `alt` según función de cada imagen; conservar vacío en imágenes puramente decorativas.

## 7. Fuentes y alcance de las afirmaciones

### Fuentes oficiales

- [SEO JavaScript, metadatos y soft 404 — Google](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).
- [Contenido útil, E-E-A-T y evaluadores — Google](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), [directrices de evaluación](https://static.googleusercontent.com/media/guidelines.raterhub.com/en//searchqualityevaluatorguidelines.pdf).
- [Títulos de resultados](https://developers.google.com/search/docs/appearance/title-link), [sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro) y [robots meta](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag).
- [Datos estructurados generales](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), [artículos](https://developers.google.com/search/docs/appearance/structured-data/article), [migas](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb), [lista de cursos](https://developers.google.com/search/docs/appearance/structured-data/course), [Schema.org BlogPosting](https://schema.org/BlogPosting).
- [Experiencia de página en Google](https://developers.google.com/search/docs/appearance/page-experience), [Web Vitals y umbrales](https://web.dev/articles/vitals).
- [Google Trends: interpretación de datos](https://support.google.com/trends/answer/4365533?hl=es), [Render: rewrites](https://render.com/docs/redirects-rewrites).

### Estudio de terceros

- [Stack Overflow Developer Survey 2026](https://survey.stackoverflow.co/2026/technology): útil para plantear temas tecnológicos; muestra una población de participantes, no demanda orgánica local.

### Qué está confirmado y qué no

- Google confirma que sus sistemas usan Core Web Vitals, pero buenos valores no garantizan primeras posiciones. E-E-A-T no es un factor de posicionamiento único; las valoraciones humanas no determinan directamente los rankings.
- Titles, descriptions, canonicals, sitemaps y datos estructurados ayudan a comunicar o descubrir contenido; no garantizan indexación, posición, texto visible ni resultados enriquecidos. Google puede ignorar la canonical sugerida.
- La documentación de listas de cursos consultada indica disponibilidad de esa función en inglés y exige, entre otros requisitos, al menos tres cursos válidos y marcado de lista. Esto no implica que las fichas de demostración sean elegibles.
- La elección de temas, la cadencia y los enlaces editoriales son recomendaciones, no factores de ranking confirmados ni volúmenes de búsqueda. Un sitio bien configurado no está necesariamente posicionado.
