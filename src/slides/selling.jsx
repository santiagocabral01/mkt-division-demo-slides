import { Quote, MessageCircleQuestion, Check } from 'lucide-react'
import { SlideHeader, Card } from '../components/SlideKit'
import { DemoStoryboard } from '../components/illus'
import Pill from '../components/ui/Pill'

/* ── 11 · Dudas frecuentes ─────────────────────────────────── */

const OBJECTIONS = [
  {
    q: '"Ya tengo una agencia."',
    a: 'No compite, convive. La agencia puede trabajar dentro de Hotel Media con las fotos, la marca y las promos ya servidas — se acaban las idas y vueltas por WhatsApp. Y el historial y las cuentas quedan siempre del hotel, no de la agencia.',
  },
  {
    q: '"Ya publica alguien de mi equipo."',
    a: 'Puede seguir haciéndolo, desde acá: el editor está pensado para el teléfono. La diferencia es que la marca sale siempre igual, lo publicado queda registrado y se mide. Y si esa persona se va, las cuentas y el historial quedan en el hotel.',
  },
  {
    q: '"¿Cuánto me va a costar?"',
    a: 'La comparación justa es contra lo que el hotel ya gasta: agencia o CM freelance, más Canva Pro, más un programador de posts. Hotel Media viene dentro de la plataforma que ya usa, con el material ya cargado.',
  },
  {
    q: '"La IA va a inventar cosas de mi hotel."',
    a: 'Es la única IA que conoce el hotel de verdad: lee las habitaciones, servicios y tarifas cargadas en el PMS y respeta la voz de marca definida (incluido "qué no decir nunca"). Y nunca publica sola: siempre propone y una persona aprueba.',
  },
  {
    q: '"No sé nada de diseño."',
    a: 'No hace falta: plantillas que ya se ven con sus fotos, el botón "Aplicar mi marca", y avisos automáticos si un texto no se lee bien. El caso de uso está pensado para recepcionistas, no para diseñadores.',
  },
  {
    q: '"No tengo material para publicar."',
    a: 'El material ya está cargado: las fotos del sitio web y de la biblioteca del PMS, y las promociones que el hotel sube para el motor de reservas. Las plantillas se muestran con esas fotos, y "Adaptar a otro formato" convierte una misma imagen en post, story y video sin volver a producir nada.',
  },
]

export function Objections() {
  return (
    <div>
      <SlideHeader
        kicker="Dudas frecuentes"
        title="Las seis dudas típicas del hotelero — y cómo las resuelve el producto."
        highlight="las resuelve el producto"
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {OBJECTIONS.map((o) => (
          <Card key={o.q} className="p-5">
            <div className="flex items-start gap-2 mb-2">
              <MessageCircleQuestion
                size={15}
                className="text-[color:var(--color-brand-text)] mt-[3px] shrink-0"
              />
              <span className="font-display text-[15px] leading-snug">{o.q}</span>
            </div>
            <p className="text-[12.5px] text-ink-soft leading-relaxed pl-[23px]">{o.a}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}

/* ── 12 · Cierre — la propuesta en 30 segundos + la demo de 5 minutos ── */

const VALUE_POINTS = [
  'Las promociones que el hotel ya carga en el PMS se convierten en publicaciones en dos clics.',
  'Sin agencia, sin Canva, sin suscripciones extra: todo el ciclo vive dentro de la plataforma.',
  'Cada publicación empuja el canal directo, con el link de reserva medido post por post.',
  'IA que conoce el hotel de verdad — y que nunca publica sin aprobación humana.',
]

export function Closing() {
  return (
    <div>
      <SlideHeader
        kicker="La propuesta · El valor, resumido"
        title="Un valor que se explica en 30 segundos y se demuestra en 5 minutos."
        highlight="se demuestra"
        lead="El producto no necesita un discurso: el flujo completo — de conectar una cuenta a medir el resultado — se ve funcionando en una demo de cinco minutos."
      />

      <div className="grid lg:grid-cols-[1.25fr_1fr] gap-5 items-stretch">
        {/* La propuesta en 30 segundos */}
        <Card className="p-6">
          <div className="flex items-start gap-4">
            <Quote size={20} className="text-[color:var(--color-brand-text)] shrink-0 mt-1" />
            <div>
              <p className="font-display text-[clamp(15px,1.5vw,18px)] leading-[1.45] tracking-tight text-ink">
                "Hotel Media es el módulo de redes sociales de Pxsol. Conectás el
                Instagram, el Facebook y el TikTok del hotel una sola vez, y desde
                el mismo sistema donde manejás las reservas creás las publicaciones
                con tus fotos y tu marca, las programás y ves qué resultado dieron.
                Las promociones que ya cargás en el PMS se convierten en posts en
                dos clics."
              </p>
              <div className="mt-3 text-[11.5px] text-ink-soft leading-relaxed">
                La idea que queda:{' '}
                <span className="text-ink font-medium">
                  la promoción que el hotel ya cargó se convierte en post en dos clics
                </span>{' '}
                — porque describe un trabajo que hoy se hace a mano.
              </div>
            </div>
          </div>
        </Card>

        {/* El valor, resumido (panel oscuro de cierre) */}
        <div
          className="rounded-2xl p-6 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #1A1A1A 0%, #2C2C2C 100%)',
            color: '#fff',
          }}
        >
          <div
            className="absolute -top-24 -right-24 w-[280px] h-[280px] rounded-full opacity-30"
            style={{ background: 'radial-gradient(circle, var(--color-brand) 0%, transparent 70%)' }}
          />
          <div className="relative">
            <Pill tone="brand" className="mb-3">
              El valor, resumido
            </Pill>
            <div className="space-y-2">
              {VALUE_POINTS.map((t) => (
                <div key={t} className="flex items-start gap-2.5">
                  <Check size={13} className="text-[#7BC9A2] mt-[3px] shrink-0" strokeWidth={2.5} />
                  <p className="text-[12.5px] text-white/85 leading-relaxed">{t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* La demo de 5 minutos */}
      <div className="text-[11px] uppercase tracking-[0.14em] text-ink-mute font-medium mt-5 mb-2.5">
        El flujo completo, demostrable en 5 minutos — cada pantalla es un argumento
      </div>
      <DemoStoryboard />
    </div>
  )
}
