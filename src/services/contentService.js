import { fetchContent } from './contentQueries'

// Copia del contenido de Supabase tomada al compilar (ver vite.config.js).
// Permite prerenderizar las páginas; el navegador la actualiza con useContent.
const snapshot = __CONTENT__

export const contentService = {
  getSnapshot: () => snapshot,
  // El cliente de Supabase se descarga aparte: no hace falta para mostrar la página.
  fetchContent: async () => fetchContent((await import('../lib/supabase')).supabase),
}
