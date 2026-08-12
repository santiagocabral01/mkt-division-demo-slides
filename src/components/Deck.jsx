import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Megaphone } from 'lucide-react'
import { BRAND_GRADIENT, BRAND_GRADIENT_H } from '../styles/brand'

/* Shell de presentación: una diapositiva por pantalla.
   Navegación: ← → ↑ ↓ / espacio / PageUp-Down / Home-End,
   botones, y puntos clickeables. El índice se refleja en el hash (#4)
   para poder compartir un slide puntual. */

function readHash(max) {
  const n = parseInt(window.location.hash.slice(1), 10)
  return Number.isFinite(n) && n >= 1 && n <= max ? n - 1 : 0
}

export default function Deck({ slides }) {
  const [i, setI] = useState(() => readHash(slides.length))

  const go = useCallback(
    (fn) => {
      setI((prev) => {
        const raw = typeof fn === 'function' ? fn(prev) : fn
        return Math.max(0, Math.min(slides.length - 1, raw))
      })
    },
    [slides.length],
  )

  useEffect(() => {
    window.history.replaceState(null, '', `#${i + 1}`)
  }, [i])

  useEffect(() => {
    const onHash = () => setI(readHash(slides.length))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [slides.length])

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest('input, textarea, select')) return
      if (['ArrowRight', 'ArrowDown', ' ', 'PageDown'].includes(e.key)) {
        e.preventDefault()
        go((p) => p + 1)
      } else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) {
        e.preventDefault()
        go((p) => p - 1)
      } else if (e.key === 'Home') {
        e.preventDefault()
        go(0)
      } else if (e.key === 'End') {
        e.preventDefault()
        go(slides.length - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, slides.length])

  const slide = slides[i]
  const Content = slide.Component

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* barra de progreso */}
      <div className="h-[3px] bg-border/60 shrink-0">
        <div
          className="h-full transition-all duration-300"
          style={{
            width: `${((i + 1) / slides.length) * 100}%`,
            background: BRAND_GRADIENT_H,
          }}
        />
      </div>

      {/* header */}
      <header className="shrink-0 border-b border-border/60 bg-[rgba(250,250,248,0.7)] backdrop-blur-md">
        <div className="max-w-[1280px] mx-auto px-8 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span
              className="w-6 h-6 rounded-md flex items-center justify-center"
              style={{ background: BRAND_GRADIENT }}
            >
              <Megaphone size={12} className="text-white" strokeWidth={2.4} />
            </span>
            <span className="font-display text-[16px] tracking-tight text-ink">
              Hotel Media
            </span>
            <span className="hp-pill hidden sm:inline-flex">
              Presentación comercial · uso interno
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[11px] uppercase tracking-[0.12em] text-ink-mute hidden md:block">
              {slide.kicker}
            </span>
            <span className="font-mono text-[12px] text-ink-soft tabular-nums">
              {String(i + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </header>

      {/* slide */}
      <main className="flex-1 overflow-y-auto flex">
        <div
          key={i}
          className="deck-in w-full max-w-[1280px] mx-auto px-8 md:px-12 py-10 my-auto"
        >
          <Content />
        </div>
      </main>

      {/* footer de navegación */}
      <footer className="shrink-0 border-t border-border/60 bg-[rgba(250,250,248,0.7)] backdrop-blur-md">
        <div className="max-w-[1280px] mx-auto px-8 h-14 flex items-center justify-between gap-4">
          <span className="text-[11px] text-ink-mute hidden md:block">
            ← → para navegar
          </span>
          <div className="flex items-center gap-1.5">
            {slides.map((s, di) => (
              <button
                key={s.id}
                aria-label={`Ir a la diapositiva ${di + 1}`}
                onClick={() => go(di)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  di === i
                    ? 'w-5 bg-[color:var(--color-brand)]'
                    : 'w-1.5 bg-border-strong hover:bg-ink-mute'
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              aria-label="Anterior"
              onClick={() => go((p) => p - 1)}
              disabled={i === 0}
              className="w-9 h-9 rounded-full border border-border bg-card text-ink-soft hover:text-ink hover:border-border-strong transition disabled:opacity-30 disabled:cursor-default inline-flex items-center justify-center"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              aria-label="Siguiente"
              onClick={() => go((p) => p + 1)}
              disabled={i === slides.length - 1}
              className="w-9 h-9 rounded-full bg-ink text-white hover:bg-[#000] transition disabled:opacity-30 disabled:cursor-default inline-flex items-center justify-center shadow-[0_4px_14px_rgba(0,0,0,0.18)]"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  )
}
