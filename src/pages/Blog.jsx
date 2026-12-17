import ArticleCard from '../components/blog/ArticleCard'
import { contentService } from '../services/contentService'
import { usePageMeta } from '../hooks/usePageMeta'
import { isPublished } from '../seo/site'

export default function Blog() {
  const hasPublished = contentService.getArticles().some(isPublished)
  usePageMeta('Blog de tecnología', hasPublished ? 'Explora artículos sobre inteligencia artificial, programación y tecnología.' : 'Explora los artículos de demostración sobre inteligencia artificial y programación.', { noindex: !hasPublished })
  return <section className="page-section"><div className="container"><div className="page-intro"><h1>Blog</h1><p>{hasPublished ? 'Artículos sobre inteligencia artificial, programación y tecnología.' : 'Los artículos de esta página son ejemplos de demostración.'}</p></div><div className="article-grid blog-grid">{contentService.getArticles().map((article) => <ArticleCard key={article.slug} article={article} />)}</div></div></section>
}
