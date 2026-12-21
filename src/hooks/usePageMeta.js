import { createContext, useContext, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { buildPageHead, DEFAULT_DESCRIPTION, serializeJsonLd } from '../seo/head'

/**
 * Durante el prerenderizado se proporciona un objeto colector: la última
 * llamada a usePageMeta del árbol deja ahí los metadatos de la ruta para
 * escribirlos en el HTML inicial. En el navegador no hay colector.
 */
export const HeadContext = createContext(null)

/**
 * Metadatos por ruta (title, description, robots, canonical, Open Graph,
 * Twitter Cards y JSON-LD). Firma compatible con las páginas existentes:
 * usePageMeta(title, description, { noindex, image, type, website, breadcrumbs, ... })
 */
export function usePageMeta(title, description = DEFAULT_DESCRIPTION, options = {}) {
  const { pathname } = useLocation()
  const collector = useContext(HeadContext)
  const head = buildPageHead({ ...options, title, description: description || DEFAULT_DESCRIPTION, pathname })
  if (collector) collector.head = head
  const serialized = JSON.stringify(head)

  useEffect(() => {
    const current = JSON.parse(serialized)
    document.title = current.title

    const managed = new Set(current.metas.map(([attribute, name]) => `${attribute}:${name}`))
    document.head.querySelectorAll('meta[data-page-meta]').forEach((tag) => {
      if (!managed.has(tag.getAttribute('data-page-meta'))) tag.remove()
    })
    for (const [attribute, name, content] of current.metas) {
      let tag = document.head.querySelector(`meta[${attribute}="${name}"]`)
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute(attribute, name)
        document.head.appendChild(tag)
      }
      tag.setAttribute('data-page-meta', `${attribute}:${name}`)
      tag.setAttribute('content', content)
    }

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = current.canonical

    let structuredData = document.getElementById('page-structured-data')
    if (current.jsonLd) {
      if (!structuredData) {
        structuredData = document.createElement('script')
        structuredData.id = 'page-structured-data'
        structuredData.type = 'application/ld+json'
        document.head.appendChild(structuredData)
      }
      structuredData.textContent = serializeJsonLd(current.jsonLd)
    } else {
      structuredData?.remove()
    }
  }, [serialized])
}

export function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}
