import { Cover, Problem, WhatIsIt } from './intro'
import { StepConnect, StepCreate, StepEdit, StepPublish, StepMeasure } from './how'
import { BeforeAfter, Differential } from './value'
import { Objections, Closing } from './selling'

/* Orden del deck. `kicker` se muestra en el header del shell. */
const SLIDES = [
  { id: 'portada', kicker: 'Hotel Media · Pxsol', Component: Cover },
  { id: 'problema', kicker: 'El punto de partida', Component: Problem },
  { id: 'que-es', kicker: 'El producto', Component: WhatIsIt },
  { id: 'conectar', kicker: 'Cómo funciona · 1/5', Component: StepConnect },
  { id: 'crear', kicker: 'Cómo funciona · 2/5', Component: StepCreate },
  { id: 'editar', kicker: 'Cómo funciona · 3/5', Component: StepEdit },
  { id: 'publicar', kicker: 'Cómo funciona · 4/5', Component: StepPublish },
  { id: 'medir', kicker: 'Cómo funciona · 5/5', Component: StepMeasure },
  { id: 'antes-despues', kicker: 'El valor', Component: BeforeAfter },
  { id: 'diferencial', kicker: 'El diferencial', Component: Differential },
  { id: 'dudas', kicker: 'Dudas frecuentes', Component: Objections },
  { id: 'cierre', kicker: 'La propuesta', Component: Closing },
]

export default SLIDES
