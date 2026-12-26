import { Link as RouterLink } from 'react-router-dom'
import { withSlash } from '../../seo/site'

/** Enlace interno con barra final: es la única forma en que Render sirve el HTML de cada página. */
export default function Link({ to, ...props }) {
  return <RouterLink to={withSlash(to)} {...props} />
}
