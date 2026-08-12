import {
  Check,
  Sparkles,
  Home,
  Image,
  CalendarDays,
  BarChart3,
  Palette,
  Users,
  Camera,
  ThumbsUp,
  Music2,
  Clock,
} from 'lucide-react'
import Pill from './ui/Pill'

/* Maqueta ilustrativa de la app hotel-media dentro del PMS:
   tabs reales (Inicio · Contenido · Calendario · Analítica · Marca · Cuentas)
   y una grilla de piezas con sus estados reales. */

const TABS = [
  { icon: Home, label: 'Inicio' },
  { icon: Image, label: 'Contenido', active: true },
  { icon: CalendarDays, label: 'Calendario' },
  { icon: BarChart3, label: 'Analítica' },
  { icon: Palette, label: 'Marca' },
  { icon: Users, label: 'Cuentas' },
]

const PIECES = [
  {
    gradient: 'linear-gradient(135deg, #1A3C5E 0%, #2A6FDB 100%)',
    caption: 'Escapada de invierno · –20%',
    tag: 'Desde promo del PMS',
    status: 'Programada',
    tone: 'cool',
    net: Camera,
  },
  {
    gradient: 'linear-gradient(135deg, #B3541E 0%, #E8A24B 100%)',
    caption: 'Desayuno con vista al valle',
    tag: 'Foto propia',
    status: 'Publicada',
    tone: 'green',
    net: Camera,
  },
  {
    gradient: 'linear-gradient(135deg, #1F8A5B 0%, #7BC9A2 100%)',
    caption: 'Late check-out de domingo',
    tag: 'Desde cero',
    status: 'Publicada',
    tone: 'green',
    net: ThumbsUp,
  },
  {
    gradient: 'linear-gradient(135deg, #4A2C6E 0%, #8B5FBF 100%)',
    caption: 'Recorrido por la suite',
    tag: 'Video',
    status: 'En cola',
    tone: 'amber',
    net: Music2,
  },
]

export default function ProductMock() {
  return (
    <div
      className="relative"
      style={{
        transform: 'perspective(1800px) rotateX(8deg) rotateY(-4deg)',
        transformOrigin: '50% 100%',
      }}
    >
      <div
        className="hp-card overflow-hidden"
        style={{ boxShadow: '0 40px 100px rgba(0,0,0,0.18)' }}
      >
        {/* topbar navegador */}
        <div className="px-4 py-2.5 border-b border-border flex items-center gap-2.5 bg-surface-hover">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF6058]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FEBE2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
          </div>
          <div className="flex-1 mx-2 px-3 py-1 text-[11px] text-ink-soft bg-card rounded font-mono">
            app.pxsol.com/hotel-media
          </div>
          <Pill tone="green">● conectado</Pill>
        </div>

        {/* header de la app: propiedad + tabs reales */}
        <div className="px-5 pt-4 pb-0 bg-card border-b border-border">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-[9px] uppercase tracking-[0.15em] text-ink-mute mb-0.5">
                Hotel Media · Propiedad
              </div>
              <div className="font-display text-[16px] leading-tight">
                Hotel Azul Marino · Cartagena
              </div>
            </div>
            <span className="hp-pill">
              <Sparkles size={10} /> Asistente
            </span>
          </div>
          <div className="flex gap-1 text-[11px]">
            {TABS.map((t) => (
              <div
                key={t.label}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-t-lg border-b-2 ${
                  t.active
                    ? 'border-[color:var(--color-brand)] text-ink font-semibold bg-surface-hover'
                    : 'border-transparent text-ink-soft'
                }`}
              >
                <t.icon size={12} strokeWidth={1.75} />
                {t.label}
              </div>
            ))}
          </div>
        </div>

        {/* grilla de piezas */}
        <div className="p-5 bg-[#FBFAF8]">
          <div className="flex items-center justify-between mb-3">
            <div className="flex gap-1.5">
              <span className="hp-pill bg-ink! text-white!" style={{ background: '#000017', color: '#fff' }}>
                Instagram · 8
              </span>
              <span className="hp-pill">Facebook · 5</span>
              <span className="hp-pill">TikTok · 2</span>
            </div>
            <span className="hp-pill">＋ Crear contenido</span>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {PIECES.map((p) => (
              <div
                key={p.caption}
                className="rounded-lg overflow-hidden border border-border bg-card"
              >
                <div
                  className="aspect-square relative flex items-end p-2"
                  style={{ background: p.gradient }}
                >
                  <p.net size={12} className="absolute top-2 right-2 text-white/80" />
                  <span className="text-white text-[9.5px] font-medium leading-tight drop-shadow">
                    {p.caption}
                  </span>
                </div>
                <div className="p-2 flex flex-col gap-1.5">
                  <span className="text-[8.5px] text-ink-mute">{p.tag}</span>
                  <Pill tone={p.tone} className="self-start text-[9px]! px-2! py-0.5!">
                    {p.status === 'En cola' && <Clock size={8} />}
                    {p.status}
                  </Pill>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* chips flotantes */}
      <div
        className="absolute -top-4 -left-8 hp-card px-4 py-2.5 flex items-center gap-2 hp-float"
        style={{ boxShadow: '0 12px 32px rgba(0,0,0,0.12)' }}
      >
        <span className="w-6 h-6 rounded-full bg-green-soft text-green flex items-center justify-center">
          <Check size={12} strokeWidth={3} />
        </span>
        <div className="text-left">
          <div className="text-[11px] text-ink font-medium leading-tight">
            Promo del PMS → post
          </div>
          <div className="text-[10px] text-ink-soft">en 2 clics, con imagen y vigencia</div>
        </div>
      </div>

      <div
        className="absolute -bottom-6 -right-6 hp-card px-4 py-2.5 flex items-center gap-2 hp-float-slow"
        style={{ boxShadow: '0 12px 32px rgba(0,0,0,0.12)' }}
      >
        <span className="w-6 h-6 rounded-full bg-[color:var(--color-brand-soft)] text-[color:var(--color-brand-text)] flex items-center justify-center">
          <Sparkles size={12} />
        </span>
        <div className="text-left">
          <div className="text-[11px] text-ink font-medium leading-tight">
            Publicado en Instagram
          </div>
          <div className="text-[10px] text-ink-soft">programado en la zona horaria del hotel</div>
        </div>
      </div>
    </div>
  )
}
