import { Link } from 'react-router-dom'

const links = [
  ['Sobre nosotros', 'sobre-nosotros'],
  ['Contacto', 'contacto'],
  ['Política de privacidad', 'privacidad'],
  ['Política de cookies', 'cookies'],
  ['Términos y condiciones', 'terminos'],
  ['Aviso de afiliados', 'afiliados'],
]

export default function Footer() {
  return <footer className="site-footer">
    <div className="container footer-inner">
      <Link className="footer-brand" to="/">dondeaprender.com</Link>
      <p>© {new Date().getFullYear()} dondeaprender.com. Todos los derechos reservados.</p>
      <nav aria-label="Enlaces de información">{links.map(([label, slug]) => <Link key={slug} to={`/informacion/${slug}`}>{label}</Link>)}</nav>
    </div>
  </footer>
}

export { links as footerLinks }
