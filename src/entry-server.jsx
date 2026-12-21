import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'
import { ThemeProvider } from './context/ThemeContext'
import { HeadContext } from './hooks/usePageMeta'
import { renderHeadHtml } from './seo/head'
import { contentService } from './services/contentService'
import { allRoutePaths } from './seo/site'

/** Renderiza una ruta a HTML y devuelve también el <head> correspondiente. */
export function render(url) {
  const collector = {}
  const html = renderToString(
    <HeadContext.Provider value={collector}>
      <StaticRouter location={url}>
        <ThemeProvider><App /></ThemeProvider>
      </StaticRouter>
    </HeadContext.Provider>,
  )
  return { html, head: collector.head ? renderHeadHtml(collector.head) : '' }
}

export const routes = allRoutePaths({ articles: contentService.getArticles(), categories: contentService.getCategories(), courses: contentService.getCourses() })
