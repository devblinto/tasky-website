import { useEffect, useState } from 'react'

/* The screen shapes the hero is drawn for. UPRIGHT is the same rule as the `upright` variant in index.css. */
export const PHONE = '(max-width: 639px)'
export const UPRIGHT = '(min-width: 640px) and (max-width: 1199px) and (orientation: portrait)'

const read = () => (window.matchMedia(PHONE).matches ? 'phone' : window.matchMedia(UPRIGHT).matches ? 'tablet' : 'wide')

export function useShape() {
  const [shape, setShape] = useState(read)
  useEffect(() => {
    const list = [PHONE, UPRIGHT].map((q) => window.matchMedia(q))
    const on = () => setShape(read())
    list.forEach((m) => m.addEventListener('change', on))
    return () => list.forEach((m) => m.removeEventListener('change', on))
  }, [])
  return shape
}
