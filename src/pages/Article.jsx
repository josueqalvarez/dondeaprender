import { Link, useParams } from 'react-router-dom'
import { formatDate } from '../components/blog/ArticleCard'
import Loading from '../components/common/Loading'
import Prose from '../components/common/Prose'
import { useContent } from '../hooks/useContent'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'
import { isPublished } from '../seo/site'

export default function Article() {
  const { slug } = useParams()
  const { articles, loading } = useContent()
  const article = articles.find((item) => item.slug === slug)
  usePageMeta(article ? article.meta_title || article.title : loading ? 'Cargando…' : 'Página no encontrada', article?.meta_description || article?.excerpt, { noindex: !isPublished(article), image: article?.image, type: 'article' })
  if (!article && loading) return <Loading />
  if (!article) return <NotFound />
  return <article className="container article-detail page-section">
    <Link className="text-link" to="/blog">← Volver al blog</Link>
    <time dateTime={article.date}>{formatDate(article.date)}</time>
    <h1>{article.title}</h1>
    {article.author && <p>Por {article.author}</p>}
    {article.image && <img className="detail-image" src={article.image} alt="" />}
    <div className="article-prose"><Prose text={article.content} /></div>
  </article>
}
