import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { canonicalUrl, SITE_NAME, SITE_URL } from '../seo/site'

export function usePageMeta(title, description = 'Explora la demostración de dondeaprender.com.', { noindex = false, image, type = 'website', website = false, breadcrumbs } = {}) {
  const { pathname, search } = useLocation()
  const breadcrumbJson = breadcrumbs ? JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  }) : ''
  useEffect(() => {
    const fullTitle = `${title} | ${SITE_NAME}`
    const url = canonicalUrl(pathname)
    document.title = fullTitle

    function setMeta(attribute, name, content) {
      let tag = document.head.querySelector(`meta[${attribute}="${name}"]`)
      if (!content) {
        tag?.remove()
        return
      }
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute(attribute, name)
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', content)
    }

    setMeta('name', 'description', description)
    setMeta('name', 'robots', noindex ? 'noindex, follow' : null)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:site_name', SITE_NAME)
    setMeta('property', 'og:image', image)
    setMeta('name', 'twitter:card', image ? 'summary_large_image' : 'summary')
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', image)

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url

    let structuredData = document.getElementById('site-structured-data')
    if (website) {
      if (!structuredData) {
        structuredData = document.createElement('script')
        structuredData.id = 'site-structured-data'
        structuredData.type = 'application/ld+json'
        document.head.appendChild(structuredData)
      }
      structuredData.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_NAME, url: SITE_URL })
    } else {
      structuredData?.remove()
    }

    let breadcrumbData = document.getElementById('breadcrumb-structured-data')
    if (breadcrumbJson) {
      if (!breadcrumbData) {
        breadcrumbData = document.createElement('script')
        breadcrumbData.id = 'breadcrumb-structured-data'
        breadcrumbData.type = 'application/ld+json'
        document.head.appendChild(breadcrumbData)
      }
      breadcrumbData.textContent = breadcrumbJson
    } else {
      breadcrumbData?.remove()
    }
  }, [title, description, noindex, image, type, website, breadcrumbJson, pathname, search])
}

export function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}
