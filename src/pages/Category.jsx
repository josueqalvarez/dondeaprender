import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { contentService } from '../services/contentService'
import CourseCard from '../components/courses/CourseCard'
import ArticleCard from '../components/blog/ArticleCard'
import SectionHeading from '../components/common/SectionHeading'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'

export default function Category() {
  const { slug } = useParams()
  const category = contentService.getCategory(slug)
  usePageMeta(category?.name || 'Página no encontrada')
  if (!category) return <NotFound />
  const courses = contentService.getCourses().filter((course) => course.category === slug)
  const articles = contentService.getArticles().filter((article) => article.category === slug)
  return <>
    <section className="category-hero"><div className="container"><span className="eyebrow purple"><Sparkles size={14} /> Categoría</span><h1>{category.name}</h1><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p></div></section>
    <section className="section"><div className="container">
      <div className="section-heading"><div><h2>Cursos recomendados de {category.name}</h2><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p></div><span className="subtle-badge">{courses.length} análisis destacados</span></div>
      <div className="course-grid">{courses.map((course) => <CourseCard key={course.slug} course={course} variant="padded" heading="h3" />)}</div>
    </div></section>
    <section className="section section-muted"><div className="container"><SectionHeading title="Artículos relacionados" description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." to="/blog" linkText="Ir al blog" /><div className="related-grid">{articles.map((article) => <ArticleCard key={article.slug} article={article} compact heading="h3" />)}</div><Link className="text-link category-more" to={`/cursos?categoria=${slug}`}>Ver todos los cursos <ArrowRight size={15} /></Link></div></section>
  </>
}
