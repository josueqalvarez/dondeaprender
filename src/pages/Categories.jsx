import { Link } from 'react-router-dom'
import { contentService } from '../services/contentService'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Categories() {
  usePageMeta('Categorías de tecnología', 'Explora las categorías de inteligencia artificial y programación de dondeaprender.com.')
  return <section className="page-section"><div className="container">
    <div className="page-intro"><h1>Categorías</h1><p>Explora nuestras categorías y descubre cursos y artículos para aprender.</p></div>
    <div className="article-grid blog-grid">{contentService.getCategories().map((category) => <article className="article-card" key={category.slug}>
      <Link to={`/categoria/${category.slug}`} tabIndex={-1} aria-hidden="true"><img src={category.image} alt="" loading="lazy" /></Link>
      <div className="article-body">
        <h2><Link to={`/categoria/${category.slug}`}>{category.name}</Link></h2>
        <p>{category.description}</p>
      </div>
    </article>)}</div>
  </div></section>
}
