/** Precio con su moneda (código ISO, p. ej. USD); null si no hay precio. */
export function formatPrice(price, currency) {
  if (price === null || price === undefined) return null
  if (Number(price) === 0) return 'Gratis'
  try {
    return new Intl.NumberFormat('es', { style: 'currency', currency }).format(price)
  } catch {
    // Moneda vacía o que no es un código ISO.
    return [price, currency].filter(Boolean).join(' ')
  }
}
