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

El servicio es síncrono porque utiliza datos locales. Al integrar Supabase habrá que adaptar sus métodos y consumidores a consultas asíncronas, con estados de carga y error. No hay autenticación, conexión ni credenciales de Supabase.

Los artículos, datos de cursos y páginas informativas son demostraciones. No se muestran enlaces de afiliado hasta disponer de destinos reales; el contenido legal deberá redactarse antes de publicar. Las fotografías de ejemplo se cargan desde Unsplash y las fuentes desde Google Fonts, por lo que requieren conexión.
