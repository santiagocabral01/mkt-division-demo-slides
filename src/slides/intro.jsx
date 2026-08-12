import {
  Camera,
  ThumbsUp,
  Music2,
  Home,
  Image,
  CalendarDays,
  BarChart3,
  Palette,
  Users,
  ArrowRight,
  Megaphone,
} from 'lucide-react'
import { Kicker, SlideTitle, Lead, SlideHeader, Card } from '../components/SlideKit'
import ProductMock from '../components/ProductMock'
import { FlowChaos, CoverChips } from '../components/illus'
import Pill from '../components/ui/Pill'
import { BRAND_GRADIENT } from '../styles/brand'

/* ── 01 · Portada ──────────────────────────────────────────── */

export function Cover() {
  return (
    <div className="text-center hp-stagger">
      <span
        className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center mb-8"
        style={{ background: BRAND_GRADIENT }}
      >
        <Megaphone size={26} className="text-white" strokeWidth={2.2} />
      </span>
      <h1 className="font-display text-[clamp(44px,6vw,76px)] leading-[1.02] tracking-tight max-w-[900px] mx-auto">
        Hotel Media
      </h1>
      <p className="mt-5 text-[18px] text-ink-soft max-w-[640px] mx-auto leading-relaxed">
        El módulo de redes sociales del PMS de Pxsol: las cuentas del hotel
        conectadas una sola vez, sus promociones convertidas en publicaciones,
        su marca aplicada en un clic y el resultado medido en reservas — sin
        salir del sistema que ya usa todos los días.
      </p>
      <div className="mt-8 flex items-center justify-center gap-6 text-[12.5px] text-ink-soft flex-wrap">
        <span className="flex items-center gap-1.5">
          <Camera size={13} /> Instagram
        </span>
        <span className="flex items-center gap-1.5">
          <ThumbsUp size={13} /> Facebook
        </span>
        <span className="flex items-center gap-1.5">
          <Music2 size={13} /> TikTok
        </span>
        <span className="text-ink-mute">·</span>
        <span>Integrado al PMS · sin herramientas externas</span>
      </div>
      <CoverChips />
      <div className="mt-12 text-[12px] text-ink-mute flex items-center justify-center gap-2">
        Avanzá con <span className="font-mono border border-border rounded px-1.5 py-0.5 bg-card">→</span>
        o con los controles de abajo
      </div>
    </div>
  )
}

/* ── 02 · El problema, contado con el proceso real ─────────── */

const CONSEQUENCES = [
  {
    t: 'Se publica poco y tarde',
    d: 'El proceso pide tanto esfuerzo que solo se hace "cuando hay tiempo". Las promos vencen sin haber llegado a las redes.',
  },
  {
    t: 'La marca no existe',
    d: 'Cada publicación sale distinta según quién la haga. El perfil no se parece al hotel ni transmite su categoría.',
  },
  {
    t: 'Todo depende de una persona',
    d: 'Las contraseñas, las fotos y el criterio viven en el celular de alguien. Si esa persona se va, las redes se apagan.',
  },
  {
    t: 'No se puede medir',
    d: 'Sin registro ni links medibles, es imposible saber si las redes traen reservas o son solo decoración.',
  },
]

export function Problem() {
  return (
    <div>
      <SlideHeader
        kicker="El punto de partida · Cómo es hoy"
        title="Publicar una promoción hoy le cuesta al hotel seis pasos y tres herramientas."
        highlight="seis pasos"
        lead="Este es el proceso que el producto reemplaza — lo que pasa en un hotel independiente típico cada vez que quiere comunicar algo:"
      />
      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-6">
        <FlowChaos />
        <div className="grid sm:grid-cols-2 gap-4">
          {CONSEQUENCES.map((c) => (
            <Card key={c.t} className="p-5">
              <div className="font-display text-[16px] leading-tight mb-1.5">{c.t}</div>
              <p className="text-[12.5px] text-ink-soft leading-relaxed">{c.d}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── 03 · Qué es Hotel Media ───────────────────────────────── */

const TABS_EXPLAINED = [
  {
    icon: Home,
    t: 'Inicio',
    d: 'El pulso de la cuenta: qué hay programado, qué se publicó, qué necesita atención.',
  },
  {
    icon: Image,
    t: 'Contenido',
    d: 'Todas las piezas del hotel, por red. Acá se crea, se edita y se publica.',
  },
  {
    icon: CalendarDays,
    t: 'Calendario',
    d: 'La agenda de publicaciones: qué sale, cuándo y en qué red. Se reprograma arrastrando.',
  },
  {
    icon: BarChart3,
    t: 'Analítica',
    d: 'Qué funcionó: alcance, interacciones, clics al link de reserva y mejores horarios.',
  },
  {
    icon: Palette,
    t: 'Marca',
    d: 'Logo, colores, tipografías y voz del hotel. Se importa del sitio web en un clic.',
  },
  {
    icon: Users,
    t: 'Cuentas',
    d: 'Las conexiones con Instagram, Facebook y TikTok, con su estado a la vista.',
  },
]

export function WhatIsIt() {
  return (
    <div>
      <SlideHeader
        kicker="El producto · Qué es"
        title="Una pestaña más del PMS que el hotel ya usa todos los días."
        highlight="PMS"
        lead="No es una herramienta aparte con otro login y otra factura: es un módulo dentro de Pxsol. Seis pestañas cubren todo el ciclo — crear, publicar, medir — con las fotos, promociones y marca que ya viven en el sistema."
      />
      <div className="grid lg:grid-cols-[420px_1fr] gap-8 items-center">
        <div className="space-y-2.5">
          {TABS_EXPLAINED.map((tab) => (
            <div key={tab.t} className="flex items-start gap-3 hp-card px-4 py-3">
              <span className="w-7 h-7 rounded-lg bg-[color:var(--color-brand-soft)] text-[color:var(--color-brand-text)] flex items-center justify-center shrink-0 mt-0.5">
                <tab.icon size={14} strokeWidth={1.75} />
              </span>
              <div>
                <span className="text-[13px] font-medium text-ink">{tab.t}</span>
                <span className="text-[12.5px] text-ink-soft leading-snug"> — {tab.d}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="hidden lg:block scale-[0.92] origin-center">
          <ProductMock />
        </div>
      </div>
    </div>
  )
}
