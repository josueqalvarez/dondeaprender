import ArticleCard from '../components/blog/ArticleCard'
import EmptyState from '../components/common/EmptyState'
import { home } from '../content/editorial'
import { useContent } from '../hooks/useContent'
import { usePageMeta } from '../hooks/usePageMeta'
import { isPublished } from '../seo/site'

export default function Blog() {
  const { articles } = useContent()
  usePageMeta('Blog de tecnología', 'Explora artículos sobre inteligencia artificial, programación y tecnología.', { noindex: !articles.some(isPublished) })
  return <section className="page-section"><div className="container">
    <div className="page-intro"><h1>Blog</h1><p>Artículos sobre inteligencia artificial, programación y tecnología.</p></div>
    {articles.length ? <div className="article-grid blog-grid">{articles.map((article) => <ArticleCard key={article.slug} article={article} />)}</div> : <EmptyState heading="h2" {...home.articles.empty} />}
  </div></section>
}
