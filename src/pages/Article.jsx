import { Link, useParams } from 'react-router-dom'
import { formatDate } from '../components/blog/ArticleCard'
import Loading from '../components/common/Loading'
import { extractFaq, hasAffiliateLinks } from '../components/common/parseProse'
import Prose from '../components/common/Prose'
import RichText from '../components/common/RichText'
import { coursesPage } from '../content/editorial'
import { useContent } from '../hooks/useContent'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'
import { articleNode, faqNode } from '../seo/head'
import { canonicalUrl, isPublished } from '../seo/site'

export default function Article() {
  const { slug } = useParams()
  const { articles, loading } = useContent()
  const article = articles.find((item) => item.slug === slug)
  const faqs = extractFaq(article?.content)
  const schema = article ? [articleNode(article), ...(faqs.length ? [faqNode(faqs, canonicalUrl(`/blog/${article.slug}`))] : [])] : []
  usePageMeta(article ? article.meta_title || article.title : loading ? 'Cargando…' : 'Página no encontrada', article?.meta_description || article?.excerpt, { noindex: !isPublished(article), image: article?.image, type: 'article', schema })
  if (!article && loading) return <Loading />
  if (!article) return <NotFound />
  return <article className="container article-detail page-section">
    <Link className="text-link" to="/blog">← Volver al blog</Link>
    <time dateTime={article.date}>{formatDate(article.date)}</time>
    <h1>{article.title}</h1>
    {article.author && <p>Por {article.author}</p>}
    {article.image && <img className="detail-image" src={article.image} alt="" />}
    {hasAffiliateLinks(article.content) && <RichText className="disclosure-note article-disclosure" text={coursesPage.disclosure} />}
    <div className="article-prose"><Prose text={article.content} /></div>
  </article>
}
