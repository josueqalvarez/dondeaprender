import { Link } from 'react-router-dom'
import { ArrowRight, BrainCircuit, Code2, Sparkles } from 'lucide-react'
import CourseCard from '../components/courses/CourseCard'
import ArticleCard from '../components/blog/ArticleCard'
import SectionHeading from '../components/common/SectionHeading'
import { contentService } from '../services/contentService'
import { usePageMeta } from '../hooks/usePageMeta'

const intro = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.'

export default function Home() {
  usePageMeta('Inicio')
  const categories = contentService.getCategories()
  return <>
    <section className="hero"><div className="container">
      <span className="eyebrow"><Sparkles size={14} /> Lorem ipsum dolor sit amet</span>
      <h1>Lorem ipsum dolor sit amet<br className="desktop-break" /> consectetur adipiscing elit</h1>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      <div className="button-row"><Link className="button" to="/cursos">Explorar cursos <ArrowRight size={16} /></Link><a className="button button-secondary" href="#categorias">Ver categorías</a></div>
    </div></section>
    <section className="section" id="categorias"><div className="container">
      <SectionHeading title="Lorem ipsum dolor sit" description={intro} />
      <div className="category-grid">{categories.map((category) => <Link className="category-card" to={`/categoria/${category.slug}`} key={category.slug}>
        <span className={`category-icon ${category.icon === 'code' ? 'purple' : ''}`}>{category.icon === 'brain' ? <BrainCircuit size={22} /> : <Code2 size={22} />}</span>
        <h3>{category.name}</h3><p>{intro} incididunt ut labore et dolore magna aliqua.</p>
        <span className="text-link">Explorar {category.name} <ArrowRight size={15} /></span>
      </Link>)}</div>
    </div></section>
    <section className="section section-muted"><div className="container">
      <SectionHeading title="Lorem ipsum dolor sit" description={intro} to="/cursos" linkText="Ver todos los cursos" />
      <div className="course-grid">{contentService.getCourses().slice(0, 3).map((course) => <CourseCard key={course.slug} course={course} heading="h3" />)}</div>
    </div></section>
    <section className="section"><div className="container">
      <SectionHeading title="Lorem ipsum dolor sit" description={intro} to="/blog" linkText="Ir al blog" />
      <div className="article-grid home-articles">{contentService.getArticles().slice(0, 3).map((article) => <ArticleCard key={article.slug} article={article} heading="h3" />)}</div>
    </div></section>
  </>
}
