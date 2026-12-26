import ArticleCard from '../components/blog/ArticleCard'
import EmptyState from '../components/common/EmptyState'
import { home } from '../content/editorial'
import { useContent } from '../hooks/useContent'
import { usePageMeta } from '../hooks/usePageMeta'
import { isPublished } from '../seo/site'

export default function Blog() {
  const { articles } = useContent()
  usePageMeta('Blog: guías e ideas para aprender', 'Guías, ideas y listas para aprender algo nuevo: qué necesitas, cómo empezar y en qué lugares de internet puedes aprenderlo, gratis o con un curso.', { noindex: !articles.some(isPublished) })
  return <section className="page-section"><div className="container">
    <div className="page-intro"><h1>Blog</h1><p>Guías e ideas para aprender algo nuevo, con los lugares de internet donde puedes hacerlo.</p></div>
    {articles.length ? <div className="article-grid blog-grid">{articles.map((article) => <ArticleCard key={article.slug} article={article} />)}</div> : <EmptyState heading="h2" {...home.articles.empty} />}
  </div></section>
}
