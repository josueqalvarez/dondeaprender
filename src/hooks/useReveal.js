import { useEffect } from 'react'

const isReveal = (animation) => animation.animationName === 'reveal'

/**
 * La animación `reveal` (index.css) corre al pintarse cada bloque. Aquí se pausa
 * en los que están fuera de pantalla y se reanuda cuando entran al hacer scroll.
 * Sin JavaScript, todo el contenido queda visible.
 */
export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
      const animation = target.getAnimations().find(isReveal)
      if (isIntersecting) {
        observer.unobserve(target)
        if (animation?.playState === 'paused') animation.play()
      } else if (animation) {
        animation.pause()
        animation.currentTime = 0
      }
    }))
    const onStart = (event) => { if (isReveal(event)) observer.observe(event.target) }

    document.getAnimations().filter(isReveal).forEach((animation) => observer.observe(animation.effect.target))
    // Bloques que se montan después: cambio de página, filtros o contenido nuevo de Supabase.
    document.addEventListener('animationstart', onStart)
    return () => {
      observer.disconnect()
      document.removeEventListener('animationstart', onStart)
    }
  }, [])
}
