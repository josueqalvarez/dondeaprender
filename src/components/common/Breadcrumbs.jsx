import { Fragment } from 'react'
import { Link } from 'react-router-dom'

/** Ruta de navegación visible; coincide con el BreadcrumbList del JSON-LD. */
export default function Breadcrumbs({ items }) {
  return <nav className="breadcrumbs" aria-label="Ruta de navegación">
    {items.map((item, index) => <Fragment key={item.path}>
      {index > 0 && <span aria-hidden="true">›</span>}
      {index === items.length - 1 ? <span aria-current="page">{item.name}</span> : <Link to={item.path}>{item.name}</Link>}
    </Fragment>)}
  </nav>
}
