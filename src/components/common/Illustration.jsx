/**
 * Ilustración o foto con dimensiones explícitas (evita CLS). La imagen principal
 * (LCP) de cada página se marca con `priority`: sin carga diferida y con
 * fetchpriority="high". El resto se carga de forma diferida.
 */
export default function Illustration({ image, priority = false, className = '', decorative = false }) {
  return <img
    className={`illustration ${className}`}
    src={image.src}
    width={image.width}
    height={image.height}
    alt={decorative ? '' : image.alt}
    loading={priority ? undefined : 'lazy'}
    decoding={priority ? undefined : 'async'}
    fetchPriority={priority ? 'high' : undefined}
  />
}
