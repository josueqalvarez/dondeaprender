import { articles, categories, courses, detailContent } from '../data/mock/content'

export const contentService = {
  getCategories: () => categories,
  getCategory: (slug) => categories.find((category) => category.slug === slug),
  getCourses: () => courses,
  getCourse: (slug) => courses.find((course) => course.slug === slug),
  getArticles: () => articles,
  getArticle: (slug) => articles.find((article) => article.slug === slug),
  getDetailContent: () => detailContent,
}
