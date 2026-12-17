import { Link } from 'react-router-dom'
import { ArrowRight, BrainCircuit, Code2, Sparkles } from 'lucide-react'
import CourseCard from '../components/courses/CourseCard'
import ArticleCard from '../components/blog/ArticleCard'
import SectionHeading from '../components/common/SectionHeading'
import { contentService } from '../services/contentService'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Home() {
  usePageMeta('Cursos y artículos de tecnología', 'Explora la demostración de dondeaprender.com, con categorías, cursos y artículos de tecnología.', { website: true })
  const categories = contentService.getCategories()
  return <>
    <section className="hero"><div className="container">
      <span className="eyebrow"><Sparkles size={14} /> Contenido de demostración</span>
      <h1>Aprende sobre tecnología<br className="desktop-break" /> con dondeaprender.com</h1>
      <p>Explora esta demostración de categorías, cursos y artículos sobre inteligencia artificial y programación. Los cursos y artículos mostrados son ejemplos.</p>
      <div className="button-row"><Link className="button" to="/cursos">Explorar cursos <ArrowRight size={16} /></Link><a className="button button-secondary" href="#categorias">Ver categorías</a></div>
    </div></section>
    <section className="section" id="categorias"><div className="container">
      <SectionHeading title="Explorar categorías" description="Descubre los temas disponibles en esta demostración." />
      <div className="category-grid">{categories.map((category) => <Link className="category-card" to={`/categoria/${category.slug}`} key={category.slug}>
        <span className={`category-icon ${category.icon === 'code' ? 'purple' : ''}`}>{category.icon === 'brain' ? <BrainCircuit size={22} /> : <Code2 size={22} />}</span>
        <h3>{category.name}</h3><p>{category.description}</p>
        <span className="text-link">Explorar {category.name} <ArrowRight size={15} /></span>
      </Link>)}</div>
    </div></section>
    <section className="section section-muted"><div className="container">
      <SectionHeading title="Ejemplos de cursos" description="Consulta las fichas de cursos de demostración." to="/cursos" linkText="Ver todos los cursos" />
      <div className="course-grid">{contentService.getCourses().slice(0, 3).map((course) => <CourseCard key={course.slug} course={course} heading="h3" />)}</div>
    </div></section>
    <section className="section"><div className="container">
      <SectionHeading title="Ejemplos de artículos" description="Conoce el diseño del blog con artículos de demostración." to="/blog" linkText="Ir al blog" />
      <div className="article-grid home-articles">{contentService.getArticles().slice(0, 3).map((article) => <ArticleCard key={article.slug} article={article} heading="h3" />)}</div>
    </div></section>
  </>
}
