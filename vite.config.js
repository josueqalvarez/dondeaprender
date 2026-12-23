import { createClient } from '@supabase/supabase-js'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createSitemap } from './src/seo/site.js'
import { fetchContent } from './src/services/contentQueries.js'

// Si Supabase no responde, la compilación falla a propósito: es preferible a
// publicar el sitio sin contenido. En desarrollo solo se avisa.
async function loadContent(command, mode) {
  try {
    const env = loadEnv(mode, process.cwd(), 'VITE_')
    return await fetchContent(createClient(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_ANON_KEY))
  } catch (error) {
    if (command === 'build') throw new Error(`No se pudo cargar el contenido de Supabase: ${error.message}`)
    console.warn('No se pudo cargar el contenido de Supabase:', error.message)
    return { categories: [], courses: [], articles: [] }
  }
}

export default defineConfig(async ({ command, mode }) => {
  const content = await loadContent(command, mode)
  return {
    define: { __CONTENT__: JSON.stringify(content) },
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'generate-sitemap',
        generateBundle() {
          this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: createSitemap(content) })
        },
      },
    ],
  }
})
