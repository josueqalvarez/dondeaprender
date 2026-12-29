import Link from '../components/common/Link'
import { ArrowRight, BookOpen, Compass, ListChecks, ShieldCheck, Sparkles } from 'lucide-react'
import CourseCard from '../components/courses/CourseCard'
import ArticleCard from '../components/blog/ArticleCard'
import SectionHeading from '../components/common/SectionHeading'
import EmptyState from '../components/common/EmptyState'
import Illustration from '../components/common/Illustration'
import RichText from '../components/common/RichText'
import Faq, { faqSchema } from '../components/common/Faq'
import { usePageMeta } from '../hooks/usePageMeta'
import { categoryGuides, home, images } from '../content/editorial'
import { useContent } from '../hooks/useContent'

const pointIcons = [Compass, ListChecks]

export default function Home() {
  usePageMeta(home.meta.title, home.meta.description, { fullTitle: true, website: true, schema: [faqSchema(home.faq.items, '/')] })
  const content = useContent()
  const { categories } = content
  const courses = content.courses.slice(0, 3)
  const articles = content.articles.slice(0, 3)
  return <>
    <section className="hero"><div className="container hero-grid">
      <div>
        <span className="eyebrow"><Sparkles size={14} /> {home.hero.eyebrow}</span>
        <h1>{home.hero.title}</h1>
        <p>{home.hero.text}</p>
        <div className="button-row"><Link className="button" to={home.hero.primary.to}>{home.hero.primary.label} <ArrowRight size={16} /></Link><Link className="button button-secondary" to={home.hero.secondary.to}>{home.hero.secondary.label}</Link></div>
      </div>
      <Illustration image={images.inicio} priority className="hero-illustration" />
    </div></section>

    <section className="section section-muted" aria-labelledby="donde-aprender"><div className="container">
      <div className="lead-block"><h2 id="donde-aprender">{home.places.title}</h2><p>{home.places.text}</p></div>
      <div className="table-wrap"><table className="compare-table">
        <caption>{home.places.caption}</caption>
        <thead><tr>{home.places.headers.map((header) => <th scope="col" key={header}>{header}</th>)}</tr></thead>
        <tbody>{home.places.rows.map(([goal, place, detail]) => <tr key={goal}><th scope="row">{goal}</th><RichText as="td" text={place} /><RichText as="td" text={detail} /></tr>)}</tbody>
      </table></div>
      <p className="source-note">{home.places.note}</p>
    </div></section>

    {categories.length > 0 && <section className="section" id="categorias"><div className="container">
      <SectionHeading title={home.categories.title} description={home.categories.description} to="/categorias" linkText="Ver todos los temas" />
      <div className="category-grid">{categories.map((category) => {
        const guide = categoryGuides[category.slug]
        return <Link className="category-card" to={`/categoria/${category.slug}`} key={category.slug}>
          {guide ? <Illustration image={guide.image} decorative className="card-photo" /> : <span className="category-icon"><BookOpen size={22} /></span>}
          <h3>{guide?.name || category.name}</h3><p>{guide?.summary || category.description}</p>
          <span className="text-link">Empezar con {(guide?.name || category.name).toLocaleLowerCase('es')} <ArrowRight size={15} /></span>
        </Link>
      })}</div>
    </div></section>}

    <section className="section section-muted" aria-labelledby="que-es"><div className="container">
      <div className="lead-block"><h2 id="que-es">{home.about.title}</h2><p>{home.about.text}</p></div>
      <ul className="feature-grid feature-grid-2">{home.about.points.map((point, index) => {
        const Icon = pointIcons[index]
        return <li className="feature-card" key={point.title}><span className="category-icon"><Icon size={22} aria-hidden="true" /></span><h3>{point.title}</h3><RichText text={point.text} /></li>
      })}</ul>
    </div></section>

    <section className="section" aria-labelledby="como-usar"><div className="container">
      <div className="section-heading"><div><h2 id="como-usar">{home.steps.title}</h2><p>{home.steps.description}</p></div></div>
      <ol className="steps-grid">{home.steps.items.map((step) => <li className="step-card" key={step.title}><Illustration image={step.image} decorative className="card-photo" /><h3>{step.title}</h3><RichText text={step.text} /></li>)}</ol>
    </div></section>

    <section className="section section-muted"><div className="container">
      <SectionHeading title={home.courses.title} description={home.courses.description} to={courses.length ? '/cursos' : undefined} linkText={home.courses.linkText} />
      {courses.length ? <div className="course-grid">{courses.map((course) => <CourseCard key={course.slug} course={course} heading="h3" />)}</div> : <EmptyState {...home.courses.empty} />}
    </div></section>

    <section className="section"><div className="container">
      <SectionHeading title={home.articles.title} description={home.articles.description} to={articles.length ? '/blog' : undefined} linkText={home.articles.linkText} />
      {articles.length ? <div className="article-grid home-articles">{articles.map((article) => <ArticleCard key={article.slug} article={article} heading="h3" />)}</div> : <EmptyState {...home.articles.empty} />}
    </div></section>

    <section className="section section-muted" aria-labelledby="transparencia"><div className="container trust-band">
      <span className="category-icon purple"><ShieldCheck size={22} aria-hidden="true" /></span>
      <div><h2 id="transparencia">{home.trust.title}</h2><p>{home.trust.text}</p></div>
      <div className="trust-links">{home.trust.links.map((link) => <Link className="text-link" key={link.to} to={link.to}>{link.label} <ArrowRight size={15} /></Link>)}</div>
    </div></section>

    <Faq title={home.faq.title} items={home.faq.items} />
  </>
}
