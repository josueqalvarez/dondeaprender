
import { useEffect, useState } from 'react'
import { contentService } from '../services/contentService'

export function useCategories() {
  const [categories, setCategories] = useState(
    contentService.getCategories()
  )

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadCategories() {
      try {
        const data = await contentService.getCategoriesFromSupabase()
        setCategories(data)
      } catch (err) {
        console.error('Error cargando categorías:', err)
        setError(err)
      } finally {
        setLoading(false)
      }
    }

    loadCategories()
  }, [])

  return { categories, loading, error }
}
