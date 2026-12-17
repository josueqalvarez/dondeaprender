import { Outlet } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import { ScrollToTop } from '../hooks/usePageMeta'

export default function MainLayout() {
  return <div className="app-shell">
    <ScrollToTop />
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <Header />
    <main id="contenido"><Outlet /></main>
    <Footer />
  </div>
}
