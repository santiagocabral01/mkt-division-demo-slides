# hotel-media-pitch

Website en formato presentación para el **equipo comercial de Pxsol**: qué es
**Hotel Media** (el módulo de redes sociales del PMS, `apex/src/app/hotel-media`),
qué valor tiene para el cliente y cómo venderlo.

- **Stack**: Vite + React 19 + Tailwind CSS 4 + lucide-react.
- **Diseño**: hereda el design system comercial de `pxsol-home-mkt-division`
  (tokens `@theme`, rojo PXSOL `#D20A11`, Work Sans/Inter, animaciones `hp-*`).
- **Contenido**: basado en el producto real (specs `HOTEL_MEDIA_SPEC.md` y
  `HOTEL_MEDIA_EDITOR_V2_SPEC.md` + código de apex). La sección "Transparencia"
  separa lo implementado de lo que está en roadmap — mantenerla al día.

## Uso

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
```

## Formato

Deck de **12 diapositivas** a pantalla completa (`src/components/Deck.jsx`):
navegación con `← → ↑ ↓ / espacio / Home / End`, botones y puntos; el hash de
la URL (`#5`) apunta a cada slide para compartirla. Si una slide no entra en
el alto de pantalla, scrollea internamente.

## Guion (una idea por slide, en `src/slides/`)

1. **Portada** — qué es y para quién es el deck.
2. **El punto de partida** — el circuito actual del hotel para publicar (6 pasos, 3 herramientas) y sus consecuencias.
3. **Qué es** — un módulo del PMS; las 6 pestañas explicadas + mock del producto.
4–8. **Cómo funciona (5 pasos)** — conectar / crear / editar / publicar / medir. Cada una cierra con "Qué le ahorra" al hotel.
9. **Antes / después** — tabla de 6 tareas concretas, proceso contra proceso.
10. **El diferencial** — las otras herramientas arrancan vacías; comparativa.
11. **Dudas frecuentes** — las 6 típicas del hotelero, con respuesta.
12. **Cierre** — la propuesta en 30 segundos, el valor resumido y la demo de 5 minutos como storyboard.
