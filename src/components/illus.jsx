import {
  Database,
  Palette,
  MessageCircle,
  Smartphone,
  XCircle,
  Camera,
  ThumbsUp,
  Music2,
  Lock,
  Heart,
  Send,
  MessageCircle as CommentIcon,
  ArrowRight,
  RefreshCw,
  Check,
  Clock,
  Wand2,
  Type,
  CalendarDays,
  BarChart3,
  Zap,
  Image as ImageIcon,
} from 'lucide-react'
import { BRAND_GRADIENT } from '../styles/brand'

/*
 * Ilustraciones de concepto — una por argumento del deck.
 * No son decoración: cada una muestra el mecanismo del que habla la slide.
 * Colores de datos: azul info (--color-cool) como hue secuencial único;
 * el rojo de marca queda reservado para acento/CTA (regla del DS).
 */

const PHOTO_GRADIENT = 'linear-gradient(135deg, #1A3C5E 0%, #2A6FDB 100%)'
const PHOTO_WARM = 'linear-gradient(135deg, #B3541E 0%, #E8A24B 100%)'

/* ── Slide 2 · El circuito actual (flujo caótico) ──────────── */

const CHAOS_STEPS = [
  { icon: Database, tool: 'PMS', text: 'La promo se carga para el motor de reservas… y ahí queda.' },
  { icon: Palette, tool: 'Canva', text: 'Alguien la rearma a mano en otra herramienta.' },
  { icon: MessageCircle, tool: 'WhatsApp', text: 'Las fotos van y vienen por chat.' },
  { icon: Smartphone, tool: 'Celular', text: 'Se publica desde la cuenta personal de alguien.' },
  { icon: XCircle, tool: '—', text: 'Nadie registra qué salió ni si sirvió.', bad: true },
]

export function FlowChaos() {
  return (
    <div className="hp-card p-6">
      <div className="text-[11px] uppercase tracking-[0.14em] text-ink-mute font-medium mb-5">
        El circuito actual — cada flecha es un lugar donde se pierde tiempo
      </div>
      <div className="relative">
        {/* línea vertical punteada que une los pasos */}
        <span
          className="absolute left-[17px] top-4 bottom-4 w-0 border-l-2 border-dashed border-border-strong"
          aria-hidden
        />
        <div className="space-y-4">
          {CHAOS_STEPS.map((s, i) => (
            <div key={s.text} className="relative flex items-center gap-3.5">
              <span
                className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center shrink-0 border-2 ${
                  s.bad
                    ? 'bg-destructive-soft text-destructive border-destructive/30'
                    : 'bg-card text-ink-soft border-border-strong'
                }`}
              >
                <s.icon size={15} strokeWidth={1.75} />
              </span>
              <p className="text-[13px] text-ink-soft leading-snug flex-1">{s.text}</p>
              <span
                className={`hp-pill shrink-0 ${s.bad ? 'bg-destructive-soft! text-destructive!' : ''}`}
                style={s.bad ? { background: 'var(--color-destructive-soft)', color: 'var(--color-destructive)' } : undefined}
              >
                {s.tool}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-5 pt-4 border-t border-border flex items-center gap-3 text-[12px] text-ink-soft">
        <Clock size={14} className="text-[color:var(--color-brand-text)]" />
        <span>
          <span className="font-display text-[16px] text-ink">≈ 1 hora</span> por pieza,
          repartida entre tres herramientas que no se hablan entre sí
        </span>
      </div>
    </div>
  )
}

/* ── Slide 4 · Diagrama de conexión ────────────────────────── */

const NETWORKS = [
  { icon: Camera, label: 'Instagram', bg: 'linear-gradient(135deg, #F58529, #DD2A7B 55%, #8134AF)' },
  { icon: ThumbsUp, label: 'Facebook', bg: '#1877F2' },
  { icon: Music2, label: 'TikTok', bg: '#000017' },
]

export function ConnectDiagram() {
  return (
    <div className="hp-card px-6 py-5 flex items-center justify-between gap-6 flex-wrap">
      {/* redes */}
      <div className="flex items-center gap-3">
        {NETWORKS.map((n) => (
          <div key={n.label} className="flex flex-col items-center gap-1.5">
            <span
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-[0_4px_12px_rgba(0,0,23,0.15)]"
              style={{ background: n.bg }}
            >
              <n.icon size={17} strokeWidth={1.9} />
            </span>
            <span className="text-[10px] text-ink-soft">{n.label}</span>
          </div>
        ))}
      </div>

      {/* conector: autorización oficial */}
      <div className="flex-1 min-w-[140px] flex flex-col items-center gap-1">
        <div className="w-full border-t-2 border-dashed border-border-strong relative">
          <ArrowRight
            size={14}
            className="absolute -right-1 -top-[8px] text-ink-mute"
          />
        </div>
        <span className="hp-pill">
          <Lock size={10} /> autorización oficial · una sola vez
        </span>
      </div>

      {/* hub */}
      <div className="flex flex-col items-center gap-1.5">
        <span
          className="px-4 h-10 rounded-xl flex items-center gap-2 text-white text-[12px] font-medium shadow-[0_6px_18px_rgba(210,10,17,0.3)]"
          style={{ background: BRAND_GRADIENT }}
        >
          <Zap size={14} /> Pxsol · Hotel Media
        </span>
        <span className="text-[10px] text-ink-soft">credenciales cifradas en el servidor</span>
      </div>

      {/* semáforo */}
      <div className="flex flex-col gap-1.5 text-[11px] text-ink-soft">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green" /> Conectada
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-amber" /> Necesita reconexión
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-border-strong" /> Desconectada
        </span>
      </div>
    </div>
  )
}

/* ── Slide 5 · De promoción del PMS a post ─────────────────── */

export function PromoToPost() {
  return (
    <div className="hp-card px-6 py-4 flex items-center justify-center gap-5 md:gap-8 flex-wrap">
      {/* ficha de promo en el PMS */}
      <div className="w-[230px] rounded-xl border border-border bg-surface-hover p-3.5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[9px] uppercase tracking-[0.14em] text-ink-mute font-medium">
            Promoción · PMS
          </span>
          <span
            className="text-[10px] font-semibold text-white rounded px-1.5 py-0.5"
            style={{ background: BRAND_GRADIENT }}
          >
            –20%
          </span>
        </div>
        <div className="flex gap-2.5">
          <span
            className="w-12 h-12 rounded-lg shrink-0"
            style={{ background: PHOTO_GRADIENT }}
          />
          <div className="min-w-0">
            <div className="text-[12.5px] font-medium text-ink leading-tight">
              Escapada de invierno
            </div>
            <div className="text-[10px] text-ink-soft mt-0.5">2 noches + desayuno</div>
            <div className="text-[10px] text-ink-mute mt-0.5">Vigencia 01/06 – 31/08</div>
          </div>
        </div>
      </div>

      {/* los 2 clics */}
      <div className="flex flex-col items-center gap-1">
        <span
          className="w-11 h-11 rounded-full flex items-center justify-center text-white shadow-[0_6px_18px_rgba(210,10,17,0.3)]"
          style={{ background: BRAND_GRADIENT }}
        >
          <ArrowRight size={17} strokeWidth={2.2} />
        </span>
        <span className="text-[11px] font-medium text-ink">2 clics</span>
        <span className="text-[10px] text-ink-mute">título, imagen y vigencia ya puestos</span>
      </div>

      {/* post en el teléfono */}
      <div className="w-[150px] rounded-[18px] border-[3px] border-ink/85 bg-card overflow-hidden shadow-[0_14px_34px_rgba(0,0,23,0.2)]">
        <div className="px-2.5 py-1.5 flex items-center gap-1.5 border-b border-border">
          <span className="w-4 h-4 rounded-full" style={{ background: PHOTO_WARM }} />
          <span className="text-[9px] font-medium text-ink">hotelazulmarino</span>
        </div>
        <div
          className="aspect-square relative flex items-end p-2"
          style={{ background: PHOTO_GRADIENT }}
        >
          <span className="text-white text-[10px] font-semibold leading-tight drop-shadow">
            Escapada de invierno · –20%
          </span>
        </div>
        <div className="px-2.5 py-1.5">
          <div className="flex items-center gap-2 text-ink-soft mb-1">
            <Heart size={11} /> <CommentIcon size={11} /> <Send size={11} />
          </div>
          <span className="inline-flex items-center gap-1 text-[8.5px] text-[color:var(--color-brand-text)] bg-[color:var(--color-brand-soft)] rounded-full px-1.5 py-0.5">
            Reservar → link medido
          </span>
        </div>
      </div>
    </div>
  )
}

/* ── Slide 6 · Mock del editor ─────────────────────────────── */

const BRAND_DOTS = ['#1A3C5E', '#E8A24B', '#FBFAF6', '#000017']

export function EditorMock() {
  return (
    <div className="hp-card overflow-hidden">
      {/* toolbar */}
      <div className="px-4 py-2.5 border-b border-border flex items-center gap-2 flex-wrap bg-surface-hover">
        {[
          [ImageIcon, 'Plantillas'],
          [Wand2, 'Filtros'],
          [Type, 'Texto'],
          [Palette, 'Marca'],
        ].map(([I, l]) => (
          <span key={l} className="hp-pill">
            <I size={10} /> {l}
          </span>
        ))}
        <span className="ml-auto hp-pill" style={{ background: 'var(--color-brand-soft)', color: 'var(--color-brand-text)' }}>
          <Wand2 size={10} /> Aplicar mi marca
        </span>
      </div>

      {/* canvas */}
      <div className="p-5 bg-[#FBFAF8]">
        <div
          className="relative rounded-lg overflow-hidden aspect-[4/3] max-h-[290px] w-full"
          style={{ background: PHOTO_GRADIENT }}
        >
          {/* zona segura */}
          <span className="absolute inset-3 border border-dashed border-white/35 rounded pointer-events-none" />
          <span className="absolute top-4 left-4 text-[8px] uppercase tracking-wider text-white/60">
            zona segura · story
          </span>

          {/* elemento de texto seleccionado, con handles */}
          <div className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2">
            <div className="relative border-2 border-white/90 px-4 py-2">
              {['-top-1 -left-1', '-top-1 -right-1', '-bottom-1 -left-1', '-bottom-1 -right-1'].map((pos) => (
                <span
                  key={pos}
                  className={`absolute ${pos} w-2 h-2 bg-white rounded-full shadow`}
                />
              ))}
              <span
                className="font-display text-[20px] text-white whitespace-nowrap"
                style={{ textShadow: '0 2px 10px rgba(0,0,23,0.45)' }}
              >
                Desayuno con vista
              </span>
            </div>
          </div>

          {/* badge de precio */}
          <span
            className="absolute top-5 right-5 text-[11px] font-semibold text-white rounded-full px-2.5 py-1"
            style={{ background: BRAND_GRADIENT }}
          >
            desde $89
          </span>

          {/* aviso de contraste */}
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-[9px] text-ink bg-white/92 rounded-full px-2 py-1 shadow">
            <Check size={9} className="text-green" strokeWidth={3} /> texto legible sobre la foto
          </span>
        </div>

        {/* paleta de marca + formatos */}
        <div className="mt-3.5 flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-ink-mute mr-1">Tu paleta</span>
            {BRAND_DOTS.map((c) => (
              <span
                key={c}
                className="w-4 h-4 rounded-full border border-border-strong"
                style={{ background: c }}
              />
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            {['1:1', '4:5', '9:16'].map((f, i) => (
              <span
                key={f}
                className={`text-[10px] font-mono rounded px-1.5 py-0.5 border ${
                  i === 0
                    ? 'border-[color:var(--color-brand)] text-[color:var(--color-brand-text)] bg-[color:var(--color-brand-soft)]'
                    : 'border-border text-ink-soft'
                }`}
              >
                {f}
              </span>
            ))}
            <span className="text-[10px] text-ink-mute ml-1">adaptar formato</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Slide 7 · Calendario + cola de publicación ────────────── */

const CAL_DAYS = Array.from({ length: 21 }, (_, i) => i + 1)
const CAL_POSTS = { 3: 'cool', 6: 'green', 10: 'cool', 13: 'brand', 17: 'green', 20: 'cool' }

export function CalendarQueue() {
  return (
    <div className="space-y-4">
      {/* mini calendario */}
      <div className="hp-card p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] uppercase tracking-[0.14em] text-ink-mute font-medium">
            Agosto · hora del hotel
          </span>
          <span className="hp-pill">
            <CalendarDays size={10} /> mes · semana · lista
          </span>
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {CAL_DAYS.map((d) => {
            const tone = CAL_POSTS[d]
            const dragged = d === 13
            return (
              <div
                key={d}
                className={`relative aspect-[5/3] rounded-md border text-[9px] p-1 ${
                  dragged
                    ? 'border-[color:var(--color-brand)] bg-[color:var(--color-brand-soft)]/50 shadow-[0_6px_16px_rgba(210,10,17,0.18)]'
                    : 'border-border bg-card'
                } text-ink-mute`}
              >
                {d}
                {tone && (
                  <span
                    className={`absolute bottom-1 left-1 right-1 h-[5px] rounded-full ${
                      tone === 'green' ? 'bg-green/70' : tone === 'brand' ? '' : 'bg-cool/60'
                    }`}
                    style={tone === 'brand' ? { background: BRAND_GRADIENT } : undefined}
                  />
                )}
                {dragged && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-ink text-white flex items-center justify-center">
                    <ArrowRight size={8} />
                  </span>
                )}
              </div>
            )
          })}
        </div>
        <div className="mt-2.5 text-[10.5px] text-ink-soft">
          Reprogramar = arrastrar el post a otro día. Las franjas sugeridas salen de las métricas de la cuenta.
        </div>
      </div>

      {/* pipeline de la cola */}
      <div className="hp-card p-4">
        <div className="text-[11px] uppercase tracking-[0.14em] text-ink-mute font-medium mb-3">
          Qué pasa al publicar
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {[
            ['En cola', 'pill'],
            ['Publicando…', 'cool'],
            ['Publicada', 'green'],
          ].map(([label, tone], i) => (
            <div key={label} className="flex items-center gap-2">
              <span
                className={`hp-pill ${
                  tone === 'green'
                    ? 'bg-green-soft! text-green!'
                    : tone === 'cool'
                      ? 'bg-cool-soft! text-cool!'
                      : ''
                }`}
                style={
                  tone === 'green'
                    ? { background: 'var(--color-green-soft)', color: 'var(--color-green)' }
                    : tone === 'cool'
                      ? { background: 'var(--color-cool-soft)', color: 'var(--color-cool)' }
                      : undefined
                }
              >
                {tone === 'green' && <Check size={10} strokeWidth={3} />}
                {label}
              </span>
              {i < 2 && <ArrowRight size={12} className="text-ink-mute" />}
            </div>
          ))}
          <span className="hp-pill ml-auto">
            <RefreshCw size={10} /> si falla, reintenta solo
          </span>
        </div>
        <div className="mt-2.5 text-[10.5px] text-ink-soft">
          Respeta el límite de 25 publicaciones/día de Instagram: difiere en vez de fallar.
        </div>
      </div>
    </div>
  )
}

/* ── Slide 8 · Panel de analítica ──────────────────────────── */

const KPIS = [
  { label: 'Alcance', value: '12.4k', delta: '+18%' },
  { label: 'Interacciones', value: '862', delta: '+9%' },
  { label: 'Clics al link de reserva', value: '214', delta: '+31%' },
]

const FORMAT_BARS = [
  { label: 'Story', pct: 92, value: '4.1%' },
  { label: 'Foto', pct: 64, value: '2.8%' },
  { label: 'Video', pct: 41, value: '1.9%' },
]

/* Ramp secuencial de un solo hue (azul info) para el heatmap */
const HEAT_RAMP = ['#EFF6FD', '#D6EFFF', '#9CCBF2', '#5B9CE4', '#2A6FDB']
const HEAT = [
  [0, 1, 1, 2, 1, 0, 0],
  [0, 1, 2, 3, 2, 1, 0],
  [1, 2, 3, 4, 3, 2, 1],
  [0, 1, 2, 3, 4, 2, 1],
]
const HEAT_PEAK = { row: 2, col: 4 }

export function AnalyticsMock() {
  return (
    <div className="hp-card p-5">
      <div className="flex items-center justify-between mb-4">
        <span className="text-[11px] uppercase tracking-[0.14em] text-ink-mute font-medium">
          Últimos 30 días · vs período anterior
        </span>
        <span className="hp-pill">
          <BarChart3 size={10} /> 7 · 30 · 90 días
        </span>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {KPIS.map((k) => (
          <div key={k.label} className="rounded-lg border border-border bg-surface-hover px-3 py-2.5">
            <div className="text-[10px] text-ink-soft leading-tight">{k.label}</div>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="font-display text-[19px] text-ink leading-none">{k.value}</span>
              <span
                className="text-[9.5px] font-medium rounded-full px-1.5 py-0.5"
                style={{ background: 'var(--color-green-soft)', color: 'var(--color-green)' }}
              >
                ▲ {k.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {/* barras por formato — un solo hue, extremos redondeados */}
        <div>
          <div className="text-[10.5px] text-ink-soft mb-2">
            Tasa de interacción por formato
          </div>
          <div className="space-y-2">
            {FORMAT_BARS.map((b) => (
              <div key={b.label} className="flex items-center gap-2">
                <span className="text-[10.5px] text-ink-soft w-9 shrink-0">{b.label}</span>
                <div className="flex-1 h-[10px] rounded-full bg-pill overflow-hidden">
                  <div
                    className="h-full rounded-full bg-cool"
                    style={{ width: `${b.pct}%` }}
                  />
                </div>
                <span className="text-[10.5px] text-ink font-medium w-8 text-right tabular-nums">
                  {b.value}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-2 text-[10px] text-ink-soft">
            Para esta cuenta, las stories rinden el doble que el video.
          </div>
        </div>

        {/* heatmap de mejores horarios */}
        <div>
          <div className="text-[10.5px] text-ink-soft mb-2">Mejores horarios · interacción</div>
          <div className="grid grid-cols-[auto_1fr] gap-1.5 items-center">
            <div />
            <div className="grid grid-cols-7 gap-1 text-[8.5px] text-ink-mute text-center">
              {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
            {['9h', '13h', '19h', '21h'].map((h, ri) => (
              <div key={h} className="contents">
                <span className="text-[8.5px] text-ink-mute pr-1">{h}</span>
                <div className="grid grid-cols-7 gap-1">
                  {HEAT[ri].map((v, ci) => (
                    <span
                      key={ci}
                      className={`h-[16px] rounded-[4px] ${
                        ri === HEAT_PEAK.row && ci === HEAT_PEAK.col
                          ? 'ring-2 ring-[color:var(--color-brand)] ring-offset-1'
                          : ''
                      }`}
                      style={{ background: HEAT_RAMP[v] }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2 text-[10px] text-ink-soft">
            El pico marcado — viernes 19h — se calcula con los datos propios, no con promedios de la industria.
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Slide 9 · Comparación de tiempo ───────────────────────── */

export function TimeCompare() {
  return (
    <div className="hp-card px-6 py-4 flex items-center gap-6 flex-wrap">
      <span className="text-[11px] uppercase tracking-[0.14em] text-ink-mute font-medium shrink-0">
        Publicar una promo
      </span>
      <div className="flex-1 min-w-[280px] space-y-2">
        <div className="flex items-center gap-3">
          <span className="text-[11px] text-ink-soft w-24 shrink-0">Hoy</span>
          <div className="flex-1 h-[12px] rounded-full bg-pill overflow-hidden">
            <div className="h-full w-full rounded-full bg-border-strong" />
          </div>
          <span className="text-[11.5px] text-ink font-medium w-16 text-right">~60 min</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[11px] text-ink-soft w-24 shrink-0">Con Hotel Media</span>
          <div className="flex-1 h-[12px] rounded-full bg-pill overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{ width: '8.3%', background: BRAND_GRADIENT }}
            />
          </div>
          <span className="text-[11.5px] font-medium w-16 text-right text-[color:var(--color-brand-text)]">
            5 min
          </span>
        </div>
      </div>
      <span className="hp-pill shrink-0">y sin salir del PMS</span>
    </div>
  )
}

/* ── Slide 10 · Hub de datos ───────────────────────────────── */

const HUB_DATA = ['Promociones', 'Fotos', 'Marca', 'Tarifas', 'Zona horaria']

export function DataHub() {
  return (
    <div className="hp-card px-5 py-4">
      <div className="text-[11px] uppercase tracking-[0.14em] text-ink-mute font-medium mb-3">
        Lo que ya está adentro cuando el hotel empieza
      </div>
      <div className="flex items-center gap-4">
        <div className="flex flex-col gap-1.5">
          {HUB_DATA.map((d) => (
            <span key={d} className="hp-pill justify-start">
              <Check size={9} className="text-green" strokeWidth={3} /> {d}
            </span>
          ))}
        </div>
        <div className="flex-1 border-t-2 border-dashed border-border-strong relative min-w-[40px]">
          <ArrowRight size={13} className="absolute -right-1 -top-[7px] text-ink-mute" />
        </div>
        <div className="flex flex-col items-center gap-1.5 shrink-0">
          <span
            className="px-3.5 h-9 rounded-xl flex items-center gap-1.5 text-white text-[11.5px] font-medium"
            style={{ background: BRAND_GRADIENT }}
          >
            <Zap size={13} /> Post listo
          </span>
          <span className="text-[9.5px] text-ink-soft text-center leading-tight">
            en Canva/Buffer, todo esto<br />se carga a mano
          </span>
        </div>
      </div>
    </div>
  )
}

/* ── Slide 11 · Storyboard de la demo ──────────────────────── */

function ThumbAccounts() {
  return (
    <div className="space-y-[3px]">
      {NETWORKS.map((n) => (
        <div key={n.label} className="flex items-center gap-1.5 rounded border border-border bg-card px-1.5 py-[2px]">
          <span className="w-3 h-3 rounded flex items-center justify-center text-white" style={{ background: n.bg }}>
            <n.icon size={7} />
          </span>
          <span className="text-[8px] text-ink-soft flex-1 truncate">{n.label}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-green" />
        </div>
      ))}
    </div>
  )
}

function ThumbPromo() {
  return (
    <div className="rounded border border-border bg-card p-1.5">
      <div className="flex items-center justify-between mb-1">
        <span className="text-[7px] uppercase tracking-wider text-ink-mute">Promo · PMS</span>
        <span className="text-[7.5px] text-white rounded px-1" style={{ background: BRAND_GRADIENT }}>
          –20%
        </span>
      </div>
      <div className="flex gap-1.5">
        <span className="w-7 h-7 rounded shrink-0" style={{ background: PHOTO_GRADIENT }} />
        <div>
          <div className="text-[8px] text-ink font-medium leading-tight">Escapada de invierno</div>
          <span className="text-[7px] text-[color:var(--color-brand-text)]">Crear post →</span>
        </div>
      </div>
    </div>
  )
}

function ThumbEditor() {
  return (
    <div className="relative rounded overflow-hidden aspect-[4/3]" style={{ background: PHOTO_GRADIENT }}>
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="border border-white/90 px-1.5 py-0.5 text-[8px] text-white font-display relative">
          Escapada –20%
          <span className="absolute -top-0.5 -left-0.5 w-1 h-1 bg-white rounded-full" />
          <span className="absolute -bottom-0.5 -right-0.5 w-1 h-1 bg-white rounded-full" />
        </span>
      </span>
      <span className="absolute bottom-1 left-1 right-1 flex gap-0.5">
        {BRAND_DOTS.slice(0, 3).map((c) => (
          <span key={c} className="w-2 h-2 rounded-full border border-white/50" style={{ background: c }} />
        ))}
      </span>
    </div>
  )
}

function ThumbSchedule() {
  return (
    <div className="grid grid-cols-5 gap-0.5">
      {Array.from({ length: 15 }, (_, i) => (
        <span
          key={i}
          className={`aspect-square rounded-[3px] border ${
            i === 8
              ? 'border-[color:var(--color-brand)] bg-[color:var(--color-brand-soft)]'
              : 'border-border bg-card'
          }`}
        >
          {i === 8 && <span className="block w-full h-full flex items-center justify-center text-[7px] text-[color:var(--color-brand-text)]">19h</span>}
        </span>
      ))}
    </div>
  )
}

function ThumbAnalytics() {
  return (
    <div className="flex items-end gap-1 h-[46px] px-1">
      {[28, 40, 24, 46, 34, 50].map((h, i) => (
        <span
          key={i}
          className={`flex-1 rounded-t-[3px] ${i === 5 ? '' : 'bg-cool/55'}`}
          style={{ height: `${h}px`, ...(i === 5 ? { background: 'var(--color-cool)' } : {}) }}
        />
      ))}
    </div>
  )
}

const DEMO_STEPS = [
  { n: '01', t: 'Cuentas', d: 'La conexión se hace una sola vez.', Thumb: ThumbAccounts },
  { n: '02', t: 'Desde promoción', d: 'La pieza nace armada con la promo real del PMS.', Thumb: ThumbPromo },
  { n: '03', t: 'Editor', d: 'Cualquiera del equipo la deja profesional.', Thumb: ThumbEditor },
  { n: '04', t: 'Programar', d: 'La semana queda armada en el calendario.', Thumb: ThumbSchedule },
  { n: '05', t: 'Analítica', d: 'Los clics al link de reserva cierran el círculo.', Thumb: ThumbAnalytics },
]

export function DemoStoryboard() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
      {DEMO_STEPS.map((s, i) => (
        <div key={s.n} className="relative hp-card p-2.5 flex flex-col">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-mono text-[10px] text-[color:var(--color-brand-text)]">{s.n}</span>
            {i < DEMO_STEPS.length - 1 && (
              <ArrowRight size={11} className="text-ink-mute hidden md:block" />
            )}
          </div>
          <div className="rounded-lg border border-border bg-surface-hover p-1.5 mb-2 h-[66px] flex flex-col justify-center overflow-hidden">
            <s.Thumb />
          </div>
          <div className="text-[12px] font-medium text-ink leading-tight">{s.t}</div>
          <p className="text-[10px] text-ink-soft leading-snug mt-0.5">{s.d}</p>
        </div>
      ))}
    </div>
  )
}

/* ── Portada · chips flotantes de concepto ─────────────────── */

export function CoverChips() {
  return (
    <div className="mt-12 flex items-center justify-center gap-4 flex-wrap">
      <div className="hp-card hp-float px-4 py-2.5 flex items-center gap-2.5">
        <span className="w-6 h-6 rounded-full bg-[color:var(--color-brand-soft)] text-[color:var(--color-brand-text)] flex items-center justify-center">
          <Zap size={12} />
        </span>
        <div className="text-left">
          <div className="text-[11px] text-ink font-medium leading-tight">Promo del PMS → post</div>
          <div className="text-[10px] text-ink-soft">en 2 clics</div>
        </div>
      </div>
      <div className="hp-card hp-float-slow px-4 py-2.5 flex items-center gap-2.5">
        <span className="w-6 h-6 rounded-full bg-cool-soft text-cool flex items-center justify-center">
          <CalendarDays size={12} />
        </span>
        <div className="text-left">
          <div className="text-[11px] text-ink font-medium leading-tight">Programada · vie 19:00</div>
          <div className="text-[10px] text-ink-soft">hora del hotel</div>
        </div>
      </div>
      <div className="hp-card hp-float px-4 py-2.5 flex items-center gap-2.5" style={{ animationDelay: '1.2s' }}>
        <span className="w-6 h-6 rounded-full bg-green-soft text-green flex items-center justify-center">
          <BarChart3 size={12} />
        </span>
        <div className="text-left">
          <div className="text-[11px] text-ink font-medium leading-tight">214 clics al link de reserva</div>
          <div className="text-[10px] text-ink-soft">este mes · +31%</div>
        </div>
      </div>
    </div>
  )
}
