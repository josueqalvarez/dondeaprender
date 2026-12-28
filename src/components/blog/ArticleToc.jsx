import { useEffect, useRef, useState } from 'react'
import { headingId } from '../common/parseProse'

/** Índice del artículo. Marca la sección que se está leyendo al hacer scroll. */
export default function ArticleToc({ sections }) {
  const [active, setActive] = useState(null)
  const nav = useRef(null)

  useEffect(() => {
    // La sección actual es la última cuyo título ya pasó el primer cuarto de la pantalla.
    const update = () => setActive(sections.map(headingId).findLast((id) =>
      document.getElementById(id)?.getBoundingClientRect().top <= window.innerHeight / 4) ?? null)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [sections])

  // Si el índice no cabe en la pantalla, mantiene a la vista la sección marcada.
  useEffect(() => {
    const link = nav.current.querySelector('[aria-current]')
    nav.current.scrollTop = link ? link.offsetTop - nav.current.clientHeight / 2 : 0
  }, [active])

  return <nav ref={nav} className="article-toc" aria-labelledby="indice">
    <h2 id="indice">En este artículo</h2>
    <ul>{sections.map((title) => <li key={title}><a href={`#${headingId(title)}`} aria-current={headingId(title) === active ? 'location' : undefined}>{title}</a></li>)}</ul>
  </nav>
}
