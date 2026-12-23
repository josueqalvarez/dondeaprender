import { useSyncExternalStore } from 'react'
import { contentService } from '../services/contentService'

// Estado compartido: todos los componentes usan una única carga desde Supabase.
// Si falla, se conserva la copia tomada al compilar.
const initialState = { ...contentService.getSnapshot(), loading: true, error: null }
let state = initialState
let started = false
const listeners = new Set()

function update(changes) {
  state = { ...state, ...changes, loading: false }
  listeners.forEach((listener) => listener())
}

function subscribe(listener) {
  listeners.add(listener)
  if (!started) {
    started = true
    contentService.fetchContent().then(update, (error) => {
      console.error('Error cargando el contenido:', error)
      update({ error })
    })
  }
  return () => listeners.delete(listener)
}

/** Categorías, cursos y artículos publicados, más `loading` y `error`. */
export function useContent() {
  return useSyncExternalStore(subscribe, () => state, () => initialState)
}
