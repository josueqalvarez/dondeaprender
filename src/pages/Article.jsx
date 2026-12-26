import { useParams } from 'react-router-dom'
import Link from '../components/common/Link'
import ArticleCard, { formatDate } from '../components/blog/ArticleCard'
import Breadcrumbs from '../components/common/Breadcrumbs'
import Loading from '../components/common/Loading'
import { extractFaq, hasAffiliateLinks, headingId, parseProse, plainText, readingMinutes, splitLead } from '../components/common/parseProse'
import Prose from '../components/common/Prose'
import RichText from '../components/common/RichText'
import { articleDisclosure } from '../content/editorial'
import { useContent } from '../hooks/useContent'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'
import { articleNode, faqNode } from '../seo/head'
import { canonicalUrl, isPublished, SITE_NAME } from '../seo/site'

export default function Article() {
  const { slug } = useParams()
  const { articles, categories, loading } = useContent()
  const article = articles.find((item) => item.slug === slug)
  const faqs = extractFaq(article?.content)
  const schema = article ? [articleNode(article), ...(faqs.length ? [faqNode(faqs, canonicalUrl(`/blog/${article.slug}`))] : [])] : []
  const breadcrumbs = article && [{ name: 'Inicio', path: '/' }, { name: 'Blog', path: '/blog' }, { name: article.title, path: `/blog/${article.slug}` }]
  usePageMeta(article ? article.meta_title || article.title : loading ? 'Cargando…' : 'Página no encontrada', article?.meta_description || article?.excerpt, { noindex: !isPublished(article), image: article?.image, type: 'article', schema, breadcrumbs })
  if (!article && loading) return <Loading />
  if (!article) return <NotFound />
  const [lead, body] = splitLead(article.content)
  const sections = parseProse(body).filter((block) => block.type === 'h2').map((block) => plainText(block.text))
  const category = categories.find((item) => item.slug === article.category)
  const updated = article.updated_at?.slice(0, 10)
  const sameCategory = (item) => Number(Boolean(article.category) && item.category === article.category)
  const related = articles.filter((item) => item.slug !== slug).sort((a, b) => sameCategory(b) - sameCategory(a)).slice(0, 2)
  return <article className="container article-detail page-section">
    <header>
      <Breadcrumbs items={breadcrumbs} />
      {category && <Link className="tag" to={`/categoria/${category.slug}`}>{category.name}</Link>}
      <h1>{article.title}</h1>
      {article.excerpt && <p className="article-deck">{article.excerpt}</p>}
      <p className="article-byline">
        <span>Por {article.author || <Link to="/informacion/sobre-nosotros">{SITE_NAME}</Link>}</span>
        <time dateTime={article.date}>{formatDate(article.date)}</time>
        {updated > article.date && <span>Actualizado el <time dateTime={updated}>{formatDate(updated)}</time></span>}
        <span>{readingMinutes(article.content)} min de lectura</span>
      </p>
      {article.image && <img className="article-cover" src={article.image} alt="" width="1280" height="720" fetchPriority="high" />}
      {hasAffiliateLinks(article.content) && <RichText className="article-disclosure" text={articleDisclosure} />}
    </header>
    <div className="article-prose"><Prose text={lead} /></div>
    {sections.length > 2 && <nav className="article-toc" aria-labelledby="indice">
      <h2 id="indice">En este artículo</h2>
      <ul>{sections.map((title) => <li key={title}><a href={`#${headingId(title)}`}>{title}</a></li>)}</ul>
    </nav>}
    <div className="article-prose"><Prose text={body} /></div>
    {related.length > 0 && <section className="article-related" aria-labelledby="relacionados">
      <h2 id="relacionados">Sigue leyendo</h2>
      <div className="related-grid">{related.map((item) => <ArticleCard key={item.slug} article={item} heading="h3" />)}</div>
    </section>}
  </article>
}
