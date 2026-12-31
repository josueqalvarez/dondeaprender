import ArticleCard from '../components/blog/ArticleCard'
import EmptyState from '../components/common/EmptyState'
import { home } from '../content/editorial'
import { useContent } from '../hooks/useContent'
import { usePageMeta } from '../hooks/usePageMeta'
import { isPublished } from '../seo/site'
import { featuredArticle } from '../services/contentQueries'

export default function Blog() {
  const { articles } = useContent()
  const featured = featuredArticle(articles)
  const others = articles.filter((article) => article !== featured)
  usePageMeta('Blog: dónde aprender y cómo estudiar mejor', 'Guías para saber dónde aprender cada tema, qué necesitas y cómo empezar, con consejos para estudiar mejor y recordar más.', { noindex: !articles.some(isPublished) })
  return <section className="page-section"><div className="container">
    <div className="page-intro"><h1>Blog</h1><p>Guías para saber dónde aprender cada tema, cómo empezar y cómo estudiar mejor.</p></div>
    {featured ? <>
      <h2 className="blog-heading">Destacado</h2>
      <ArticleCard article={featured} featured heading="h3" />
    </> : <EmptyState heading="h2" {...home.articles.empty} />}
    {others.length > 0 && <>
      <h2 className="blog-heading">Más artículos</h2>
      <div className="article-grid blog-grid">{others.map((article) => <ArticleCard key={article.slug} article={article} heading="h3" />)}</div>
    </>}
  </div></section>
}
