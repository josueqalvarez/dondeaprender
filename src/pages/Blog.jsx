import ArticleCard from '../components/blog/ArticleCard'
import { contentService } from '../services/contentService'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Blog() {
  usePageMeta('Blog')
  return <section className="page-section"><div className="container"><div className="page-intro"><h1>Blog</h1><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p></div><div className="article-grid blog-grid">{contentService.getArticles().map((article) => <ArticleCard key={article.slug} article={article} />)}</div></div></section>
}
