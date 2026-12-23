import { useContent } from './useContent'

export function useCategories() {
  const { categories, loading, error } = useContent()
  return { categories, loading, error }
}
