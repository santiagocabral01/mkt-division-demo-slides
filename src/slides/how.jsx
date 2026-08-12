import {
  Plug,
  Sparkles,
  Zap,
  Upload,
  FilePlus2,
  Wand2,
  Type,
  Image as ImageIcon,
  LayoutTemplate,
  Send,
  RefreshCw,
  Lightbulb,
  ShieldCheck,
  Bot,
} from 'lucide-react'
import { SlideHeader, Card, CheckItem, ValueNote } from '../components/SlideKit'
import {
  ConnectDiagram,
  PromoToPost,
  EditorMock,
  CalendarQueue,
  AnalyticsMock,
} from '../components/illus'
import Pill from '../components/ui/Pill'

/* ── 04 · Paso 1: conectar ─────────────────────────────────── */

export function StepConnect() {
  return (
    <div>
      <SlideHeader
        kicker="Cómo funciona · Paso 1 de 5"
        title="Conectar las cuentas: una sola vez, sin compartir contraseñas."
        highlight="una sola vez"
        lead="La contraseña se escribe en la ventana oficial de cada red, nunca en Pxsol — igual que entrar a una app con una cuenta de Google."
      />
      <ConnectDiagram />
      <div className="grid md:grid-cols-3 gap-5 mt-5">
        <Card className="p-5">
          <Plug size={17} className="text-[color:var(--color-brand-text)] mb-2.5" strokeWidth={1.75} />
          <div className="font-display text-[16px] mb-2 leading-tight">Qué se conecta</div>
          <ul className="space-y-2">
            <CheckItem>Instagram — incluso si el perfil no cuelga de ninguna página de Facebook, el caso que traba a la mayoría de las herramientas</CheckItem>
            <CheckItem>Facebook: la página del hotel, eligiendo cuál si administra varias</CheckItem>
            <CheckItem>TikTok, varias cuentas por red y varias propiedades</CheckItem>
          </ul>
        </Card>
        <Card className="p-5">
          <ShieldCheck size={17} className="text-[color:var(--color-brand-text)] mb-2.5" strokeWidth={1.75} />
          <div className="font-display text-[16px] mb-2 leading-tight">Qué pasa después</div>
          <ul className="space-y-2">
            <CheckItem>Cada cuenta queda con su semáforo de estado a la vista</CheckItem>
            <CheckItem>Si un permiso vence, la app avisa y guía la reconexión en dos clics</CheckItem>
            <CheckItem>Desconectar es un botón — y avisa qué publicaciones programadas se cancelan</CheckItem>
          </ul>
        </Card>
        <Card className="p-5">
          <Sparkles size={17} className="text-[color:var(--color-brand-text)] mb-2.5" strokeWidth={1.75} />
          <div className="font-display text-[16px] mb-2 leading-tight">Si algo falta, lo dice</div>
          <ul className="space-y-2">
            <CheckItem>¿Instagram personal? Explica cómo pasarlo a perfil de empresa, paso a paso</CheckItem>
            <CheckItem>¿No sos administrador de la página? Te dice qué pedirle a quién</CheckItem>
            <CheckItem>Cada error viene con causa y solución, no con un código críptico</CheckItem>
          </ul>
        </Card>
      </div>
      <ValueNote>
        El hotel deja de depender del celular de una persona. Las cuentas son de
        la empresa, cualquiera del equipo autorizado publica, y si quien "manejaba
        el Instagram" se va, no se lleva nada.
      </ValueNote>
    </div>
  )
}

/* ── 05 · Paso 2: crear ────────────────────────────────────── */

export function StepCreate() {
  return (
    <div>
      <SlideHeader
        kicker="Cómo funciona · Paso 2 de 5"
        title="Crear: el material ya está adentro."
        highlight="ya está adentro"
        lead="Canva o Buffer arrancan vacíos y hay que llevarles todo. Hotel Media arranca con las promociones, las fotos y la marca que el hotel ya cargó en Pxsol."
      />
      <PromoToPost />
      <div className="grid md:grid-cols-3 gap-5 mt-5">
        <Card className="p-5 border-2 border-[color:var(--color-brand-soft)]">
          <div className="flex items-center justify-between mb-2.5">
            <Zap size={17} className="text-[color:var(--color-brand-text)]" strokeWidth={1.75} />
            <Pill tone="brand">El camino estrella</Pill>
          </div>
          <div className="font-display text-[16px] mb-2 leading-tight">Desde una promoción del PMS</div>
          <ul className="space-y-2">
            <CheckItem>Lee las promos, vouchers y anuncios reales del módulo Promociones</CheckItem>
            <CheckItem>La pieza nace con título, imagen y vigencia — no se publican ofertas vencidas</CheckItem>
          </ul>
        </Card>
        <Card className="p-5">
          <Upload size={17} className="text-[color:var(--color-brand-text)] mb-2.5" strokeWidth={1.75} />
          <div className="font-display text-[16px] mb-2 leading-tight">Subiendo fotos o videos propios</div>
          <ul className="space-y-2">
            <CheckItem>El caso del día a día: la foto linda del desayuno, directo desde el teléfono</CheckItem>
            <CheckItem>La app mira la proporción y propone el formato correcto — lista para publicar tal cual, o se pasa por el editor</CheckItem>
          </ul>
        </Card>
        <Card className="p-5">
          <FilePlus2 size={17} className="text-[color:var(--color-brand-text)] mb-2.5" strokeWidth={1.75} />
          <div className="font-display text-[16px] mb-2 leading-tight">Desde cero</div>
          <ul className="space-y-2">
            <CheckItem>Para fechas especiales, avisos o contenido sin promo asociada</CheckItem>
            <CheckItem>Las fotos salen de la biblioteca del PMS — la misma del sitio web — y las plantillas se muestran con ellas, no con stock</CheckItem>
          </ul>
        </Card>
      </div>
      <ValueNote>
        Crear un post deja de ser "empezar de cero en otra herramienta". La
        información ya existe; Hotel Media la junta y el hotel solo decide qué
        comunicar.
      </ValueNote>
    </div>
  )
}

/* ── 06 · Paso 3: editar ───────────────────────────────────── */

export function StepEdit() {
  return (
    <div>
      <SlideHeader
        kicker="Cómo funciona · Paso 3 de 5"
        title="El editor: resultado profesional sin saber diseño."
        highlight="sin saber diseño"
        lead="Un editor visual propio dentro del PMS, pensado primero para el teléfono. Se maneja como las stories de Instagram: tocar, arrastrar, listo."
      />
      <div className="grid lg:grid-cols-[1.15fr_1fr] gap-6 items-start">
        <EditorMock />
        <div className="grid sm:grid-cols-2 gap-4">
          <Card className="p-4.5">
            <LayoutTemplate size={16} className="text-[color:var(--color-brand-text)] mb-2" strokeWidth={1.75} />
            <div className="font-display text-[15px] mb-1.5 leading-tight">Plantillas con tus fotos</div>
            <p className="text-[12px] text-ink-soft leading-relaxed">
              La galería se muestra renderizada con la foto real de la pieza: el
              hotel elige viendo cómo quedaría lo suyo, no un ejemplo genérico.
            </p>
          </Card>
          <Card className="p-4.5">
            <Wand2 size={16} className="text-[color:var(--color-brand-text)] mb-2" strokeWidth={1.75} />
            <div className="font-display text-[15px] mb-1.5 leading-tight">"Aplicar mi marca"</div>
            <p className="text-[12px] text-ink-soft leading-relaxed">
              Un botón pone colores, tipografía y logo. Es lo que hace que todo
              el feed se vea de la misma casa, lo publique quien lo publique.
            </p>
          </Card>
          <Card className="p-4.5">
            <ImageIcon size={16} className="text-[color:var(--color-brand-text)] mb-2" strokeWidth={1.75} />
            <div className="font-display text-[15px] mb-1.5 leading-tight">La foto, bien mostrada</div>
            <p className="text-[12px] text-ink-soft leading-relaxed">
              Encuadre arrastrando, 12 filtros con intensidad, ajustes finos y
              degradados para que el texto se lea. "Adaptar a otro formato"
              convierte un post en story solo.
            </p>
          </Card>
          <Card className="p-4.5">
            <Type size={16} className="text-[color:var(--color-brand-text)] mb-2" strokeWidth={1.75} />
            <div className="font-display text-[15px] mb-1.5 leading-tight">Sin errores tontos</div>
            <p className="text-[12px] text-ink-soft leading-relaxed">
              Zonas seguras por red, aviso si un texto queda ilegible (con
              arreglo de un toque), deshacer/rehacer y autosave: si se cierra el
              navegador, la edición se recupera.
            </p>
          </Card>
        </div>
      </div>
      <ValueNote>
        El hotel deja de pagar Canva Pro y de pelear con el diseño. Cualquiera
        del equipo produce piezas profesionales y siempre de la misma marca —
        desde el teléfono, en minutos. Y todo se puede descargar en alta calidad
        para usar fuera de redes.
      </ValueNote>
    </div>
  )
}

/* ── 07 · Paso 4: publicar y programar ─────────────────────── */

export function StepPublish() {
  return (
    <div>
      <SlideHeader
        kicker="Cómo funciona · Paso 4 de 5"
        title="Publicar y programar: una sentada deja la semana resuelta."
        highlight="la semana resuelta"
        lead="La app acompaña con lo que un community manager sabría: cuánto texto acepta cada red, qué va en el primer comentario, y a qué hora del hotel — no del navegador — tiene que salir."
      />
      <div className="grid lg:grid-cols-[1.15fr_1fr] gap-6 items-start">
        <CalendarQueue />
        <div className="space-y-4">
          <Card className="p-5">
            <Send size={17} className="text-[color:var(--color-brand-text)] mb-2.5" strokeWidth={1.75} />
            <div className="font-display text-[16px] mb-2 leading-tight">El compositor</div>
            <ul className="space-y-2">
              <CheckItem>Texto con contador por red — Instagram corta en 2.200 caracteres y la app lo marca antes</CheckItem>
              <CheckItem>Hashtags y primer comentario, como lo haría un CM</CheckItem>
              <CheckItem>Link de reserva con etiqueta de seguimiento automática en cada post</CheckItem>
              <CheckItem>Antes de encolar, una verificación revisa formato, cuenta e imagen</CheckItem>
            </ul>
          </Card>
          <Card className="p-5">
            <RefreshCw size={17} className="text-[color:var(--color-brand-text)] mb-2.5" strokeWidth={1.75} />
            <div className="font-display text-[16px] mb-2 leading-tight">Historial completo</div>
            <ul className="space-y-2">
              <CheckItem>Ver el post publicado en la red, reutilizarlo, cancelarlo o eliminarlo</CheckItem>
              <CheckItem>Si algo falla de forma definitiva, la app muestra el motivo real de Meta — no "error desconocido"</CheckItem>
            </ul>
          </Card>
        </div>
      </div>
      <ValueNote>
        El hotel programa la semana en una sentada y se olvida: las publicaciones
        salen solas, a la hora correcta, y si algo falla la app lo resuelve o lo
        explica — nadie descubre a los tres días que el post nunca salió.
      </ValueNote>
    </div>
  )
}

/* ── 08 · Paso 5: medir ────────────────────────────────────── */

export function StepMeasure() {
  return (
    <div>
      <SlideHeader
        kicker="Cómo funciona · Paso 5 de 5"
        title="Medir: dejar de publicar a ciegas."
        highlight="a ciegas"
        lead="Analítica responde lo que el hotelero se pregunta de verdad: ¿esto lo ve alguien? ¿qué contenido me funciona? ¿a qué hora conviene publicar? Sin jerga de marketing."
      />
      <div className="grid lg:grid-cols-[1.3fr_1fr] gap-6 items-start">
        <AnalyticsMock />
        <div className="space-y-4">
          <Card className="p-5">
            <Lightbulb size={17} className="text-[color:var(--color-brand-text)] mb-2.5" strokeWidth={1.75} />
            <div className="font-display text-[16px] mb-2 leading-tight">Sugerencias con acción</div>
            <ul className="space-y-2">
              <CheckItem>"Tus stories de los viernes rinden el doble" — con el botón para actuar: crear o programar</CheckItem>
              <CheckItem>Se calculan con reglas sobre las métricas reales; la IA solo las redacta, no las inventa</CheckItem>
            </ul>
          </Card>
          <Card className="p-5">
            <Bot size={17} className="text-[color:var(--color-brand-text)] mb-2.5" strokeWidth={1.75} />
            <div className="font-display text-[16px] mb-2 leading-tight">El asistente</div>
            <ul className="space-y-2">
              <CheckItem>Conoce la propiedad: habitaciones, servicios, tarifas y la voz de la marca</CheckItem>
              <CheckItem>Responde "¿qué me funcionó mejor este mes?" mirando las métricas de verdad</CheckItem>
              <CheckItem>Regla fija: propone, nunca ejecuta — nada se publica sin aprobación humana, y nunca inventa precios</CheckItem>
            </ul>
          </Card>
        </div>
      </div>
      <ValueNote>
        El hotel sabe si las redes le sirven sin contratar a un analista: qué
        publicar más, a qué hora, y cuántos clics fueron hacia el motor de
        reservas.
      </ValueNote>
    </div>
  )
}
