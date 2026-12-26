import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import Link from '../common/Link'
import { BookOpen, ChevronDown, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { contentService } from '../../services/contentService'
import { useCategories } from '../../hooks/useCategories'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [categoriesOpen, setCategoriesOpen] = useState(false)
  const [query, setQuery] = useState('')
  const { theme, toggleTheme } = useTheme()
  const { categories } = useCategories()
  const navigate = useNavigate()

  function search(event) {
    event.preventDefault()
    navigate(`/cursos/${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`)
    setMenuOpen(false)
  }

  function closeMenus() {
    setMenuOpen(false)
    setCategoriesOpen(false)
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" to="/" onClick={closeMenus}><span className="brand-icon" aria-hidden="true"><BookOpen size={16} /></span>dondeaprender.com</Link>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegación principal">
          <NavLink end to="/" onClick={closeMenus}>Inicio</NavLink>
          <div className="nav-dropdown">
            <NavLink to="/categorias/" onClick={closeMenus}>Categorías</NavLink>
            {categories.length > 0 && <button type="button" className={categoriesOpen ? 'nav-active' : ''} onClick={() => setCategoriesOpen(!categoriesOpen)} aria-label={categoriesOpen ? 'Ocultar categorías' : 'Mostrar categorías'} aria-expanded={categoriesOpen} aria-controls="category-menu">
              <ChevronDown size={14} />
            </button>}
            <div className="dropdown-menu" id="category-menu" hidden={!categoriesOpen}>
              {categories.map((category) => <NavLink key={category.slug} to={`/categoria/${category.slug}/`} onClick={closeMenus}>{category.name}</NavLink>)}
            </div>
          </div>
          <NavLink to="/cursos/" onClick={closeMenus}>Cursos</NavLink>
          <NavLink to="/blog/" onClick={closeMenus}>Blog</NavLink>
          <form className="mobile-search search-form" onSubmit={search}>
            <Search size={16} /><input aria-label="Buscar cursos" placeholder="Buscar cursos, temas..." value={query} onChange={(event) => setQuery(event.target.value)} />
          </form>
        </nav>
        <div className="header-actions">
          <form className="desktop-search search-form" onSubmit={search}>
            <Search size={16} /><input aria-label="Buscar cursos" placeholder="Buscar cursos, temas..." value={query} onChange={(event) => setQuery(event.target.value)} />
          </form>
          <button className="icon-button" type="button" onClick={toggleTheme} aria-label={theme === 'light' ? 'Activar modo oscuro' : 'Activar modo claro'} title={theme === 'light' ? 'Activar modo oscuro' : 'Activar modo claro'}>
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button className="icon-button menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}
