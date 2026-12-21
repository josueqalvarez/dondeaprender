
import { supabase } from '../lib/supabase'
import {
  articles,
  categories,
  courses,
  detailContent
} from '../data/mock/content'

export const contentService = {
  // Categorías desde Supabase
  async getCategoriesFromSupabase() {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('is_active', true)
      .order('name')

    if (error) throw error

    return data.map((category) => ({
      ...category,
      image: category.image_url,
      icon: category.slug === 'inteligencia-artificial'
        ? 'brain'
        : 'code',
    }))
  },

  // Datos locales de respaldo para el prerenderizado
  getCategories: () => categories,

  getCategory: (slug) =>
    categories.find((category) => category.slug === slug),

  getCourses: () => courses,
  getCourse: (slug) => courses.find((course) => course.slug === slug),
  getArticles: () => articles,
  getArticle: (slug) => articles.find((article) => article.slug === slug),
  getDetailContent: () => detailContent,
}
