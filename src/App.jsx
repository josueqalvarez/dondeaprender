import { Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import Category from './pages/Category'
import Categories from './pages/Categories'
import CourseDetail from './pages/CourseDetail'
import Blog from './pages/Blog'
import Article from './pages/Article'
import Information from './pages/Information'
import NotFound from './pages/NotFound'

export default function App() {
  return <Routes><Route element={<MainLayout />}>
    <Route index element={<Home />} />
    <Route path="cursos" element={<Catalog />} />
    <Route path="categorias" element={<Categories />} />
    <Route path="categoria/:slug" element={<Category />} />
    <Route path="curso/:slug" element={<CourseDetail />} />
    <Route path="blog" element={<Blog />} />
    <Route path="blog/:slug" element={<Article />} />
    <Route path="informacion/:slug" element={<Information />} />
    <Route path="*" element={<NotFound />} />
  </Route></Routes>
}
