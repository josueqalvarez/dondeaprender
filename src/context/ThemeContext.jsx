import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)
const storageKey = 'dondeaprender-theme'

function initialTheme() {
  const saved = localStorage.getItem(storageKey)
  return saved === 'light' || saved === 'dark'
    ? saved
    : 'light'
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(initialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
  }, [theme])

  function toggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light'
    localStorage.setItem(storageKey, next)
    setTheme(next)
  }

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}
