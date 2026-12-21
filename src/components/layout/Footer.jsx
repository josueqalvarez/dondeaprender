import { Link } from 'react-router-dom'

const links = [
  ['Sobre nosotros', 'sobre-nosotros'],
  ['Contacto', 'contacto'],
  ['Política de privacidad', 'privacidad'],
  ['Política de cookies', 'cookies'],
  ['Términos y condiciones', 'terminos'],
  ['Aviso de afiliados', 'afiliados'],
]

const explore = [
  ['Inicio', '/'],
  ['Categorías', '/categorias'],
  ['Inteligencia artificial', '/categoria/inteligencia-artificial'],
  ['Programación', '/categoria/programacion'],
  ['Cursos', '/cursos'],
  ['Blog', '/blog'],
]

export default function Footer() {
  return <footer className="site-footer">
    <div className="container footer-top">
      <div className="footer-about">
        <Link className="footer-brand" to="/">dondeaprender.com</Link>
        <p>Guía independiente en español para aprender inteligencia artificial y programación: qué aprender, por dónde empezar y cómo elegir cursos.</p>
        <p className="footer-disclosure">Algunos enlaces del sitio pueden ser de afiliado: si compras a través de ellos, podemos recibir una comisión sin costo adicional para ti. <Link to="/informacion/afiliados">Más información sobre los enlaces de afiliado</Link>.</p>
      </div>
      <nav aria-label="Explorar el sitio" className="footer-column"><h2>Explorar</h2>{explore.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}</nav>
      <nav aria-label="Enlaces de información" className="footer-column"><h2>Información</h2>{links.map(([label, slug]) => <Link key={slug} to={`/informacion/${slug}`}>{label}</Link>)}</nav>
    </div>
    <div className="container footer-inner">
      <p>© {new Date().getFullYear()} dondeaprender. Todos los derechos reservados.</p>
      <p><a href="mailto:contacto@dondeaprender.com">contacto@dondeaprender.com</a></p>
    </div>
  </footer>
}

export { links as footerLinks }
