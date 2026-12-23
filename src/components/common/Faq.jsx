import { ChevronDown } from 'lucide-react'
import { faqNode } from '../../seo/head'
import { canonicalUrl } from '../../seo/site'
import { plainText } from './parseProse'

/** Bloque de preguntas frecuentes visible (requisito para usar FAQPage). */
export default function Faq({ title, items, headingId = 'preguntas-frecuentes' }) {
  return <section className="section editorial-section" aria-labelledby={headingId}><div className="container narrow">
    <h2 id={headingId}>{title}</h2>
    <div className="accordion faq-list">{items.map((item) => <details key={item.question}>
      <summary><h3>{item.question}</h3><ChevronDown size={16} aria-hidden="true" /></summary>
      <p>{item.answer}</p>
    </details>)}</div>
  </div></section>
}

export function faqSchema(items, path) {
  return faqNode(items.map((item) => ({ question: item.question, answer: plainText(item.answer) })), canonicalUrl(path))
}
