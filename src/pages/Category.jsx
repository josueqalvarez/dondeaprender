import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { contentService } from '../services/contentService'
import CourseCard from '../components/courses/CourseCard'
import ArticleCard from '../components/blog/ArticleCard'
import SectionHeading from '../components/common/SectionHeading'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'
import { isPublished } from '../seo/site'

export default function Category() {
  const { slug } = useParams()
  const category = contentService.getCategory(slug)
  const hasPublishedContent = [...contentService.getCourses(), ...contentService.getArticles()].some((item) => item.category === slug && isPublished(item))
  usePageMeta(category?.name || 'Página no encontrada', category?.description, { noindex: !category || !hasPublishedContent })
  if (!category) return <NotFound />
  const courses = contentService.getCourses().filter((course) => course.category === slug)
  const articles = contentService.getArticles().filter((article) => article.category === slug)
  return <>
    <section className="category-hero"><div className="container"><span className="eyebrow purple"><Sparkles size={14} /> Categoría</span><h1>{category.name}</h1><p>{category.description} {!hasPublishedContent && 'El contenido mostrado es de demostración.'}</p></div></section>
    <section className="section"><div className="container">
      <div className="section-heading"><div><h2>Cursos de {category.name}</h2><p>Explora los cursos de esta categoría.</p></div><span className="subtle-badge">{courses.length} cursos</span></div>
      <div className="course-grid">{courses.map((course) => <CourseCard key={course.slug} course={course} variant="padded" heading="h3" />)}</div>
    </div></section>
    <section className="section section-muted"><div className="container"><SectionHeading title="Artículos relacionados" description="Explora los artículos de esta categoría." to="/blog" linkText="Ir al blog" /><div className="related-grid">{articles.map((article) => <ArticleCard key={article.slug} article={article} compact heading="h3" />)}</div><Link className="text-link category-more" to={`/cursos?categoria=${slug}`}>Ver todos los cursos <ArrowRight size={15} /></Link></div></section>
  </>
}
