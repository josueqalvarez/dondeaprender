import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ThemeProvider } from './context/ThemeContext'
import './styles/index.css'

const container = document.getElementById('root')
const app = <React.StrictMode>
  <BrowserRouter>
    <ThemeProvider><App /></ThemeProvider>
  </BrowserRouter>
</React.StrictMode>

// Cada ruta conocida se sirve con su HTML prerenderizado (ver scripts/prerender.mjs).
// Si la ruta pedida no coincide con la prerenderizada (por ejemplo, una URL
// inexistente que el servidor resuelve con index.html), se renderiza desde cero.
const normalize = (path) => (path.replace(/\/+$/, '') || '/')
const prerenderedPath = container.dataset.prerenderedPath
let currentPath = window.location.pathname
try { currentPath = decodeURIComponent(currentPath) } catch { /* se usa la ruta tal cual */ }

if (container.hasChildNodes() && prerenderedPath && normalize(prerenderedPath) === normalize(currentPath)) {
  hydrateRoot(container, app)
} else {
  container.textContent = ''
  createRoot(container).render(app)
}
