import { useEffect, useRef, useState } from 'react'

/* Revela sus hijos al entrar al viewport. `delay` (ms) escalona la entrada;
   `variant` elige la dirección (up | left | right | scale). */
export default function Reveal({
  children,
  className = '',
  variant = '',
  delay = 0,
  as: Tag = 'div',
  style,
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const variantClass = variant ? `hp-reveal-${variant}` : ''

  return (
    <Tag
      ref={ref}
      className={`hp-reveal ${variantClass} ${visible ? 'is-visible' : ''} ${className}`}
      style={{ ...style, ...(delay ? { '--hp-delay': `${delay}ms` } : null) }}
    >
      {children}
    </Tag>
  )
}
