import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { articles, categories, courses } from './src/data/mock/content.js'
import { createSitemap } from './src/seo/site.js'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'generate-sitemap',
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: createSitemap({ articles, categories, courses }) })
      },
    },
  ],
})
