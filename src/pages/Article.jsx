import { Link, useParams } from 'react-router-dom'
import { formatDate } from '../components/blog/ArticleCard'
import { contentService } from '../services/contentService'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'

export default function Article() {
  const { slug } = useParams()
  const article = contentService.getArticle(slug)
  usePageMeta(article?.title || 'Página no encontrada', article?.excerpt)
  if (!article) return <NotFound />
  return <article className="container article-detail page-section"><Link className="text-link" to="/blog">← Volver al blog</Link><time dateTime={article.date}>{formatDate(article.date)}</time><h1>{article.title}</h1><img className="detail-image" src={article.image} alt={article.imageAlt} /><div className="article-prose">{contentService.getDetailContent().paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></article>
}
