import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)
export const THEME_STORAGE_KEY = 'dondeaprender-theme'

function savedTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    return saved === 'light' || saved === 'dark' ? saved : null
  } catch {
    return null
  }
}

export function ThemeProvider({ children }) {
  // El primer render siempre es "light" para coincidir con el HTML prerenderizado.
  // El script en línea de index.html ya aplica el tema guardado antes de pintar,
  // así que no hay parpadeo; aquí solo se sincroniza el estado tras hidratar.
  const [theme, setTheme] = useState('light')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const saved = savedTheme()
    if (saved) setTheme(saved)
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
  }, [theme, ready])

  function toggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light'
    try { window.localStorage.setItem(THEME_STORAGE_KEY, next) } catch { /* almacenamiento no disponible */ }
    setTheme(next)
  }

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}
