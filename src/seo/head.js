import { absoluteUrl, canonicalUrl, DEFAULT_OG_IMAGE, INSTAGRAM_URL, LOGO_URL, SITE_ALTERNATE_NAMES, SITE_DESCRIPTION, SITE_LANGUAGE, SITE_NAME, SITE_URL, CONTACT_EMAIL } from './site.js'

export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`

export const DEFAULT_DESCRIPTION = SITE_DESCRIPTION

/** Nodo Organization: solo datos visibles y verificables en el sitio. */
export function organizationNode() {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAMES,
    url: `${SITE_URL}/`,
    logo: { '@type': 'ImageObject', url: absoluteUrl(LOGO_URL), width: 512, height: 512 },
    email: CONTACT_EMAIL,
    sameAs: [INSTAGRAM_URL],
    description: SITE_DESCRIPTION,
  }
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAMES,
    url: `${SITE_URL}/`,
    inLanguage: SITE_LANGUAGE,
    description: SITE_DESCRIPTION,
    publisher: { '@id': ORGANIZATION_ID },
  }
}

export function breadcrumbNode(breadcrumbs) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  }
}

/** Artículo del blog. Sin autor indicado, firma la organización. */
export function articleNode(article) {
  const url = canonicalUrl(`/blog/${article.slug}`)
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: article.title,
    description: article.meta_description || article.excerpt || undefined,
    image: absoluteUrl(article.image || DEFAULT_OG_IMAGE),
    datePublished: article.date,
    dateModified: article.updated_at || article.date,
    inLanguage: SITE_LANGUAGE,
    author: article.author ? { '@type': 'Person', name: article.author } : { '@type': 'Organization', '@id': ORGANIZATION_ID, name: SITE_NAME, url: `${SITE_URL}/` },
    publisher: { '@id': ORGANIZATION_ID },
    mainEntityOfPage: { '@id': `${url}#webpage` },
  }
}

export function faqNode(faqs, url) {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
}

/**
 * Construye los metadatos de una ruta. Es una función pura: se usa en el
 * prerenderizado (HTML inicial) y en el cliente (navegación SPA).
 */
export function buildPageHead({
  title,
  description = DEFAULT_DESCRIPTION,
  pathname = '/',
  noindex = false,
  image,
  imageAlt,
  type = 'website',
  fullTitle = false,
  website = false,
  pageType = 'WebPage',
  breadcrumbs,
  schema = [],
  dateModified,
}) {
  const documentTitle = fullTitle ? title : `${title} | ${SITE_NAME}`
  const url = canonicalUrl(pathname)
  const usesDefaultImage = !image
  const ogImage = absoluteUrl(image || DEFAULT_OG_IMAGE)
  const ogImageAlt = imageAlt || (usesDefaultImage ? 'dondeaprender: guía en español para encontrar dónde aprender en internet' : undefined)

  const metas = [
    ['name', 'description', description],
    ['name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'],
    ['property', 'og:title', documentTitle],
    ['property', 'og:description', description],
    ['property', 'og:type', type],
    ['property', 'og:url', url],
    ['property', 'og:site_name', SITE_NAME],
    ['property', 'og:locale', 'es_LA'],
    ['property', 'og:image', ogImage],
    ['property', 'og:image:width', usesDefaultImage || image?.endsWith('.png') ? '1200' : null],
    ['property', 'og:image:height', usesDefaultImage || image?.endsWith('.png') ? '630' : null],
    ['property', 'og:image:alt', ogImageAlt],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', documentTitle],
    ['name', 'twitter:description', description],
    ['name', 'twitter:image', ogImage],
    ['name', 'twitter:image:alt', ogImageAlt],
  ]

  const graph = []
  if (website) graph.push(organizationNode(), websiteNode())
  if (!noindex) {
    graph.push({
      '@type': pageType,
      '@id': `${url}#webpage`,
      url,
      name: documentTitle,
      description,
      inLanguage: SITE_LANGUAGE,
      isPartOf: { '@id': WEBSITE_ID },
      publisher: { '@id': ORGANIZATION_ID },
      ...(pageType === 'AboutPage' || website ? { about: { '@id': ORGANIZATION_ID } } : {}),
      primaryImageOfPage: { '@type': 'ImageObject', url: ogImage },
      ...(breadcrumbs ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
      ...(dateModified ? { dateModified } : {}),
    })
  }
  if (breadcrumbs) graph.push({ ...breadcrumbNode(breadcrumbs), '@id': `${url}#breadcrumb` })
  graph.push(...schema)

  return {
    title: documentTitle,
    canonical: url,
    metas: metas.filter(([, , content]) => content),
    jsonLd: graph.length ? { '@context': 'https://schema.org', '@graph': graph } : null,
  }
}

const escapeAttr = (value) => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escapeText = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
export const serializeJsonLd = (data) => JSON.stringify(data).replace(/</g, '\\u003c')

/** HTML del <head> para el prerenderizado. */
export function renderHeadHtml(head) {
  return [
    `<title>${escapeText(head.title)}</title>`,
    ...head.metas.map(([attribute, name, content]) => `<meta ${attribute}="${name}" content="${escapeAttr(content)}" />`),
    `<link rel="canonical" href="${escapeAttr(head.canonical)}" />`,
    head.jsonLd ? `<script type="application/ld+json" id="page-structured-data">${serializeJsonLd(head.jsonLd)}</script>` : '',
  ].filter(Boolean).join('\n    ')
}
