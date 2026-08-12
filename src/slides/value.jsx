import { Check, X, ArrowRight, Store, Camera, Link2 } from 'lucide-react'
import { SlideHeader, Card } from '../components/SlideKit'
import { TimeCompare, DataHub } from '../components/illus'
import Pill from '../components/ui/Pill'

/* ── 09 · Antes / después ──────────────────────────────────── */

const BEFORE_AFTER = [
  {
    task: 'Publicar una promoción',
    before: 'Copiarla a mano a Canva, buscar la foto, armar la pieza, pasarla al teléfono. ~1 hora y 3 herramientas.',
    after: '"Crear desde promoción": la pieza nace con título, imagen y vigencia. 5 minutos, sin salir del PMS.',
  },
  {
    task: 'Mantener la marca',
    before: 'Cada publicación sale distinta según quién la haga y con qué app.',
    after: 'El botón "Aplicar mi marca" pone colores, tipografía y logo. Todo el feed se ve de la misma casa.',
  },
  {
    task: 'Planificar la semana',
    before: 'No se planifica: se publica cuando alguien se acuerda y tiene un hueco.',
    after: 'Una sentada deja la semana programada en el calendario, cada post a su mejor horario.',
  },
  {
    task: 'Saber si sirvió',
    before: 'Nada se mide. Las redes son un acto de fe.',
    after: 'Alcance, interacciones y clics al link de reserva por publicación, comparados mes contra mes.',
  },
  {
    task: 'Depender de personas',
    before: 'Contraseñas y criterio en el celular de una persona. Si se va, se apagan las redes.',
    after: 'Cuentas conectadas a nombre de la empresa. Cualquiera del equipo autorizado continúa el trabajo.',
  },
  {
    task: 'El costo',
    before: 'Agencia o community manager como costo fijo mensual, más Canva Pro, más un programador de posts.',
    after: 'Incluido en la plataforma que ya usa, con el material ya cargado.',
  },
]

export function BeforeAfter() {
  return (
    <div>
      <SlideHeader
        kicker="El valor · La vida del hotel, antes y después"
        title="Esto es lo que le cambia el día a día."
        highlight="día a día"
        lead="Seis tareas del día a día del hotel, proceso contra proceso. Acá vive el valor comercial del producto: no agrega una obligación más — reemplaza un costo y un esfuerzo que ya existen."
      />
      <TimeCompare />
      <div className="hp-card overflow-hidden overflow-x-auto mt-5">
        <table className="w-full text-left border-collapse min-w-[860px]">
          <thead>
            <tr className="border-b border-border">
              <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.12em] text-ink-mute font-medium w-[18%]">
                Tarea
              </th>
              <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.12em] text-ink-mute font-medium w-[41%]">
                Hoy
              </th>
              <th className="px-5 py-3.5 text-[11px] uppercase tracking-[0.12em] font-medium w-[41%] text-[color:var(--color-brand-text)] bg-[color:var(--color-brand-soft)]/40">
                Con Hotel Media
              </th>
            </tr>
          </thead>
          <tbody>
            {BEFORE_AFTER.map((r) => (
              <tr key={r.task} className="border-b border-border last:border-0 align-top">
                <td className="px-5 py-3.5 text-[13px] font-medium text-ink leading-snug">
                  {r.task}
                </td>
                <td className="px-5 py-3.5 text-[12.5px] text-ink-soft leading-relaxed">
                  {r.before}
                </td>
                <td className="px-5 py-3.5 text-[12.5px] text-ink leading-relaxed bg-[color:var(--color-brand-soft)]/25">
                  {r.after}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* ── 10 · El diferencial ───────────────────────────────────── */

const COMPARISON_ROWS = [
  'Conoce las promociones y tarifas reales del hotel',
  'Usa las fotos y la marca que ya están en el sistema',
  'Publica y programa en las 3 redes con calendario',
  'Mide clics hacia el motor de reservas',
  'Sin costo extra de herramientas ni idas y vueltas',
]

const COMPETITORS = [
  { name: 'Hotel Media', highlight: true, rows: [true, true, true, true, true] },
  { name: 'Agencia / CM externo', rows: [false, false, true, 'parcial', false] },
  { name: 'Canva + Buffer', rows: [false, false, 'parcial', false, false] },
]

function CellMark({ v }) {
  if (v === true)
    return (
      <span className="w-6 h-6 rounded-full bg-green-soft text-green inline-flex items-center justify-center">
        <Check size={13} strokeWidth={2.5} />
      </span>
    )
  if (v === 'parcial')
    return (
      <span className="w-6 h-6 rounded-full bg-amber-soft text-[#8B6F1F] inline-flex items-center justify-center text-[10px] font-semibold">
        ~
      </span>
    )
  return (
    <span className="w-6 h-6 rounded-full bg-pill text-ink-mute inline-flex items-center justify-center">
      <X size={12} strokeWidth={2.5} />
    </span>
  )
}

export function Differential() {
  return (
    <div>
      <SlideHeader
        kicker="El diferencial · Contra qué competimos"
        title="Las otras herramientas arrancan vacías. Esta arranca con el hotel adentro."
        highlight="con el hotel adentro"
        lead="A Buffer, Canva o la agencia hay que llevarles todo: fotos, marca, promociones, textos. Hotel Media ya lo tiene, porque vive donde ese material se carga."
      />
      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-6 items-start">
        <div className="hp-card overflow-hidden overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[560px]">
            <thead>
              <tr className="border-b border-border">
                <th className="px-5 py-3 text-[11px] uppercase tracking-[0.12em] text-ink-mute font-medium w-[44%]">
                  Lo que el hotel necesita
                </th>
                {COMPETITORS.map((c) => (
                  <th
                    key={c.name}
                    className={`px-4 py-3.5 text-[12px] font-display text-center leading-tight ${
                      c.highlight
                        ? 'bg-[color:var(--color-brand-soft)] text-[color:var(--color-brand-text)]'
                        : 'text-ink'
                    }`}
                  >
                    {c.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row, ri) => (
                <tr key={row} className="border-b border-border last:border-0">
                  <td className="px-5 py-3 text-[12.5px] text-ink-soft leading-snug">{row}</td>
                  {COMPETITORS.map((c) => (
                    <td
                      key={c.name}
                      className={`px-4 py-3 text-center ${
                        c.highlight ? 'bg-[color:var(--color-brand-soft)]/40' : ''
                      }`}
                    >
                      <CellMark v={c.rows[ri]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <DataHub />
      </div>
      <div className="grid md:grid-cols-3 gap-4 mt-5">
        {[
            {
              icon: Store,
              t: 'No compite con la agencia',
              d: 'Si el hotel tiene agencia, trabaja acá adentro con el material ya servido. Si no tiene, no la necesita para el día a día.',
            },
            {
              icon: Camera,
              t: 'El caso que otros no resuelven',
              d: 'Instagram sin página de Facebook — común en hoteles chicos — se conecta directo. En otras herramientas es un callejón sin salida.',
            },
            {
              icon: Link2,
              t: 'Al servicio del canal directo',
              d: 'Cada post lleva el link del motor de reservas con seguimiento: el objetivo es traer reservas sin comisión, no juntar likes.',
            },
          ].map((c) => (
            <Card key={c.t} className="p-4 flex items-start gap-3">
              <span className="w-7 h-7 rounded-lg bg-[color:var(--color-brand-soft)] text-[color:var(--color-brand-text)] flex items-center justify-center shrink-0">
                <c.icon size={14} strokeWidth={1.75} />
              </span>
              <div>
                <div className="font-display text-[14px] leading-tight mb-1">{c.t}</div>
                <p className="text-[12px] text-ink-soft leading-relaxed">{c.d}</p>
              </div>
            </Card>
          ))}
      </div>
    </div>
  )
}
