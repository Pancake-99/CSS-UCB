import { useEffect, useRef, useState } from 'react'

//hook reutilizable pa' animaciones de scroll reveal
//usa inline styles pa' que tailwind no los sobreescriba
export function useReveal(delay = 0) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay)
          observer.unobserve(el)
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  const style = visible
    ? { opacity: 1, transform: 'translateY(0)', transition: 'opacity 0.5s ease-out, transform 0.5s ease-out' }
    : { opacity: 0, transform: 'translateY(40px)', transition: 'opacity 0.5s ease-out, transform 0.5s ease-out' }

  return { ref, style }
}

//componente wrapper pa' simplicar el uso en jsx
export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const { ref, style } = useReveal(delay)
  return (
    <Tag ref={ref} style={style} className={className}>
      {children}
    </Tag>
  )
}
