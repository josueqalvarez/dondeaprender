import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function SectionHeading({ title, description, to, linkText }) {
  return <div className="section-heading">
    <div><h2>{title}</h2>{description && <p>{description}</p>}</div>
    {to && <Link className="text-link" to={to}>{linkText} <ArrowRight size={15} /></Link>}
  </div>
}
