import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function usePageMeta(title, description = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.') {
  useEffect(() => {
    document.title = `${title} | dondeaprender.com`
    document.querySelector('meta[name="description"]').setAttribute('content', description)
  }, [title, description])
}

export function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}
