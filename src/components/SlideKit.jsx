import Headline from './ui/Headline'
import Pill from './ui/Pill'

/* Piezas compartidas por todas las diapositivas, para mantener
   una jerarquía visual constante en todo el deck. */

export function Kicker({ children, tone = 'neutral' }) {
  return (
    <Pill tone={tone} className="mb-4">
      ✦ {children}
    </Pill>
  )
}

export function SlideTitle({ children, highlight, className = '' }) {
  return (
    <Headline
      as="h2"
      highlight={highlight}
      className={`font-display text-[clamp(26px,3.2vw,40px)] leading-[1.08] tracking-tight ${className}`}
    >
      {children}
    </Headline>
  )
}

export function Lead({ children, className = '' }) {
  return (
    <p className={`mt-3 text-[14.5px] text-ink-soft leading-relaxed ${className}`}>
      {children}
    </p>
  )
}

export function SlideHeader({ kicker, kickerTone, title, highlight, lead, center = false }) {
  return (
    <div className={`mb-8 ${center ? 'text-center' : ''}`}>
      <Kicker tone={kickerTone}>{kicker}</Kicker>
      <SlideTitle highlight={highlight} className={center ? 'max-w-[820px] mx-auto' : 'max-w-[860px]'}>
        {title}
      </SlideTitle>
      {lead && <Lead className={center ? 'max-w-[680px] mx-auto' : 'max-w-[760px]'}>{lead}</Lead>}
    </div>
  )
}

export function Card({ children, className = '' }) {
  return <div className={`hp-card p-6 ${className}`}>{children}</div>
}

/* Ítem con check verde — para listas de capacidades */
export function CheckItem({ children }) {
  return (
    <li className="flex items-start gap-2 text-[12.5px] text-ink-soft leading-relaxed">
      <svg
        viewBox="0 0 24 24"
        className="w-3.5 h-3.5 mt-[3px] shrink-0 text-green"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
      {children}
    </li>
  )
}

/* Bloque "qué le facilita al hotel" al pie de las slides de producto */
export function ValueNote({ children }) {
  return (
    <div className="mt-6 rounded-xl border border-[color:var(--color-brand-soft)] bg-[color:var(--color-brand-soft)]/40 px-5 py-4 flex items-start gap-3">
      <span className="text-[color:var(--color-brand-text)] font-display text-[13px] uppercase tracking-[0.12em] shrink-0 mt-0.5">
        Qué le ahorra
      </span>
      <p className="text-[13.5px] text-ink leading-relaxed">{children}</p>
    </div>
  )
}
