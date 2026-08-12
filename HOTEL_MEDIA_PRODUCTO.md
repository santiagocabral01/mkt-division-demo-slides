# Hotel Media — Documento de producto

> Qué es la app, qué contiene y cómo funciona cada parte.
> Basado en el código real (`apex/src/app/hotel-media` + `editor/api/src/services/hotelMedia`) y los specs `HOTEL_MEDIA_SPEC.md` y `HOTEL_MEDIA_EDITOR_V2_SPEC.md`. Actualizado: agosto 2026.

---

## 1. Qué es

**Hotel Media es el módulo de gestión de redes sociales dentro del PMS de Pxsol** (`/hotel-media`). Conecta por OAuth las cuentas de **Instagram, Facebook y TikTok** del hotel, permite crear piezas desde cero, desde las **promociones reales del PMS** o desde material propio, editarlas en un **editor visual propio** (tipo Canva, 100% en el navegador) y publicarlas o programarlas con calendario editorial, cola de publicación con reintentos y panel de métricas — todo con la identidad de marca del hotel y un **asistente de IA que conoce la propiedad**.

La diferencia estructural con cualquier herramienta externa (Buffer, Later, Canva): **vive donde el material ya está cargado**. Las fotos son las de la biblioteca del PMS, la marca se importa del sitio web, las promociones son las del módulo Promociones, las tarifas y la zona horaria son las reales de la propiedad.

---

## 2. Estructura general

La app se organiza en **6 pestañas** (linkeables por `?tab=`) más un **asistente de IA** en panel lateral:

| Pestaña | Qué contiene |
|---|---|
| **Inicio** | Dashboard con el pulso de la cuenta |
| **Contenido** | Todas las piezas, por red; creación y edición |
| **Calendario** | Agenda de publicaciones + panel de publicaciones |
| **Analítica** | Métricas, mejores horarios, sugerencias |
| **Marca** | Brand kit, voz de marca, preferencias |
| **Cuentas** | Conexiones OAuth con las redes |

### Inicio (dashboard)

- KPIs clicables: cuentas conectadas (X/3), piezas creadas, programadas, publicadas.
- Actividad reciente de la cola con miniatura, red y estado.
- Accesos rápidos a las acciones frecuentes.
- Alerta visible cuando una cuenta **necesita reconexión**.

---

## 3. Cuentas y conexión (OAuth)

### Redes y proveedores

Tres proveedores de OAuth reales:

1. **`instagram`** — Instagram Login **directo, sin necesidad de página de Facebook** (es el default para IG). Resuelve el caso, muy común en hoteles chicos, de un Instagram que no cuelga de ninguna página — un callejón sin salida en la mayoría de las herramientas del mercado.
2. **`meta`** — Facebook Login for Business (con `config_id` y selección de activos): trae la página de Facebook y el Instagram vinculado.
3. **`tiktok`** — cuenta de TikTok del hotel.

### Cómo funciona la conexión

- Flujo en **popup con `postMessage`** (fallback a redirect completo).
- `state` firmado con HMAC, de un solo uso (anti-CSRF).
- La contraseña se escribe **en la ventana oficial de cada red, nunca en Pxsol**.
- Los **tokens quedan cifrados AES-256-GCM en el servidor** — nunca viajan al navegador.
- Refresh automático de tokens + **job de salud** que detecta expiraciones.
- Si Meta devuelve varias páginas/cuentas, un diálogo permite **elegir cuál conectar**.
- Se pueden conectar **varias cuentas por red** y varias propiedades.

### Estados y asistencia

- Semáforo por cuenta: **Conectada / Necesita reconexión / Desconectada / No disponible**.
- **Asistente de precondiciones** con pasos concretos para los bloqueos típicos:
  - Instagram personal → cómo convertirlo a perfil de empresa.
  - Instagram sin página de Facebook → usar el camino directo.
  - No sos administrador de ninguna página → qué pedir y a quién.
  - Permiso no concedido en el login → cómo repetir la autorización.
- **Desconectar con revocación real**, avisando cuántas publicaciones programadas se cancelan.
- Cada error se muestra con **causa y solución**, no con un código críptico.

---

## 4. Creación de contenido (pestaña Contenido)

### Los tres caminos

1. **Desde una promoción del PMS** *(el diferencial del producto)*
   - Lee las **promos, vouchers y anuncios reales** del PMS (recurso `pug` de api2 — el mismo del módulo Promociones).
   - La pieza nace armada: **título, descripción, imagen y vigencia ya puestos**.
   - La vigencia evita publicar ofertas vencidas.

2. **Subiendo material propio**
   - Fotos o videos directo desde el teléfono o la computadora.
   - La app mide el archivo en el cliente y **elige el formato publicable según la relación de aspecto** (post, story, video).
   - Límites: 8 MB imagen / 100 MB video. Subida secuencial con progreso ("Subiendo 2 de 5…").
   - Queda registrada como render vigente: **lista para publicar tal cual** o pasar por el editor.

3. **Desde cero**
   - Elige red y formato, y se abre el editor.
   - Las fotos salen de la **file-library del PMS** — la misma biblioteca del sitio web, sin volver a subir nada.

### La grilla de piezas

- Tabs por red con contador real (Instagram · N, Facebook · N, TikTok · N).
- Badges de formato y tamaño; estados **Programada / Publicada / Solo descarga**.
- Acciones siempre visibles: **Editar · Descargar (.zip) · Duplicar · Eliminar · Publicar**.
- Estados de vacío / sin conexión / error resueltos (no hay pantallas rotas).

### Phone preview

Marco de teléfono con el perfil real de IG/FB/TikTok (datos de la cuenta conectada); la grilla del perfil muestra **solo lo publicado de verdad desde la app**.

---

## 5. El editor de imágenes ("Studio", v2)

Overlay **full-screen, mobile-first**. Arquitectura: DOM para editar (fluido en el teléfono) + Canvas 2D para exportar (paridad garantizada por contrato DOM↔canvas).

### Manipulación directa

- Seleccionar / mover / escalar / rotar con handles; gestos táctiles; zoom y pan del lienzo.
- **Snapping con guías** de alineación.
- **Zonas seguras por red**: marca lo que la interfaz de stories/reels va a tapar.
- Duplicar/eliminar flotantes, atajos de teclado, nudge con flechas.

### Texto (nivel Instagram)

- Edición inline sobre el lienzo.
- Tipografías del brand kit + Google Fonts curadas.
- **8 estilos rápidos**: Clásico, Neón, Contorno, Máquina, Pastilla, Editorial, Sello, Cita.
- Contorno, caja de fondo tipo pill por línea, interlineado, espaciado entre letras, mayúsculas, sombra, cursiva, alineación.
- Color picker propio con **paleta de marca** + cuentagotas.
- **Asistente de contraste**: "este texto puede costar de leer" + arreglo de un toque.

### Imagen y fondo

- **Encuadre** con punto focal (arrastrar + zoom) y presets de proporción **1:1 / 4:5 / 16:9 / 9:16** — el punto de interés se mantiene al cambiar de formato.
- **12 filtros con nombre** (Vívido, Cálido, Frío, Dorado, B/N, B/N intenso, Sepia, Suave, Cine, Tropical, Nítido…) con **slider de intensidad**.
- Ajustes finos: brillo, contraste, color, temperatura, desenfoque, viñeta.
- Espejar, esquinas redondeadas, marco, sombra.
- Fondo: foto (file-library) / color / **degradado con presets** (Sombra abajo, Velo oscuro, Atardecer, Océano, Arena, Foco…).

### Elementos

- 8 formas geométricas.
- **~40 íconos hoteleros**: wifi, pileta, desayuno, spa, playa, check-in, mascotas…
- Stickers emoji por categorías.
- Badges de precio / descuento / fecha.
- **Logo del brand kit en un clic** (con CTA a cargarlo si falta).

### Capas y plantillas

- Lista de capas: ocultar / bloquear / duplicar / eliminar / reordenar / alinear en la pieza.
- **Galería de plantillas renderizada con la foto real de la pieza** (no ejemplos de stock); "Empezar de cero"; badge "Actual".

### Automatizaciones de marca

- **"Aplicar mi marca"**: re-aplica paleta, tipografías y logo sobre cualquier pieza.
- **"Adaptar a otro formato"**: crea una pieza nueva reencuadrada y reposicionada (post → story, etc.).

### Robustez

- Deshacer / rehacer; hoja de atajos.
- **Autosave local con recuperación**: si se cierra el navegador, la edición sin guardar se recupera.
- Onboarding de 3 pasos la primera vez; confirmación al salir con cambios.

### Exportación

- **.zip multi-formato / multi-variante** en alta calidad (para imprenta, WhatsApp, pantalla del lobby…).
- El render final se sube a la file-library como URL pública (requisito de las APIs de IG/TikTok), con checksum para detectar renders desactualizados.
- Manejo real de CORS de fotos (espejo S3 del CDN `files-p.pxsol.com`).

### Video (slideshow)

- Portada + fotos, duración por slide, transiciones (corte, fundido, barrido).
- **Render server-side con FFmpeg o Creatomate** según configuración (flag de capacidad; si no hay proveedor, el tab lo avisa).
- Música: solo librería licenciada o audio propio.

---

## 6. Publicación

### El compositor

- Cuenta destino e **idioma del copy** (independiente del idioma de la interfaz).
- Caption con **contador por red** (IG/TikTok: 2.200 caracteres; FB: 63.206) — avisa antes de pasarse.
- Hashtags y **primer comentario** (donde los hoteles suelen poner los tags).
- **Link de reserva con UTM automático** por publicación (toggle) — `utm_content={assetId}`, la base para atribuir clics y, a futuro, reservas.
- **Publicar ahora o programar** con fecha/hora **en la zona horaria de la propiedad** (no la del navegador).

### Preflight

Antes de encolar, una verificación valida: formato vs red, render disponible y actualizado, estado del token, cupo disponible. Errores bloqueantes y advertencias diferenciados.

### La cola (worker)

- Estados: `queued → publishing → published / failed / canceled`.
- **Reintentos con backoff** para errores transitorios.
- **Clasificación retryable vs permanente** (códigos de Graph 100/10/200/299/803 no se reintentan; se muestra el motivo real de Meta).
- **Respeta el límite de 25 publicaciones/24 h de Instagram**: difiere en vez de fallar.
- Idempotencia (no publica dos veces por un reintento).

### Panel de publicaciones

- Filtros: Todas / En cola / Publicadas / Fallidas.
- **Ver en la red** (permalink), **reutilizar** (duplica la pieza), cancelar, reintentar.
- **Eliminar de la red** con confirmación (irreversible; conserva el registro y las métricas).

---

## 7. Calendario editorial

- Vistas **Mes / Semana / Lista**, navegación por período, todo rotulado en **hora del hotel**.
- **Reprogramar arrastrando** el post a otro día.
- "Programar en este día" con selector de pieza.
- **Fechas comerciales del destino**: feriados, temporada, eventos.
- **Franjas de mejores horarios** derivadas de las métricas reales de la cuenta.

---

## 8. Analítica

- Rangos de **7 / 30 / 90 días**, siempre **comparados contra el período anterior**.
- KPIs: alcance, interacciones, tasa de interacción, seguidores nuevos, **clics al link de reserva**.
- Evolución de seguidores por red.
- **Rendimiento por formato** (foto / story / video).
- **Heatmap de mejores horarios** construido con los datos propios de la cuenta, no con promedios de la industria.
- Tabla ordenable por publicación (ranking de qué rindió).
- **Panel de sugerencias** con CTA directo ("Generar" / "Programar").
- Botón "Actualizar métricas" (sync manual) además de los jobs periódicos de insights por publicación y por cuenta.

---

## 9. Marca (brand kit)

- **Brand kit por empresa** (heredado por cada propiedad): logo principal / isotipo / inverso (desde la file-library), **paleta de 5 roles**, tipografías de títulos y texto con peso, marca de agua.
- **Voz de marca**: tono, público, política de emojis y **"qué no decir nunca"** + brief del hotel.
- **"Importar de mi sitio web"**: trae paleta, tipografías y logo desde el sitio del builder FW4 en un clic.
- Preferencias por propiedad: idiomas del contenido, zona horaria, link de reserva y plantilla de UTM.

---

## 10. IA

### El asistente (panel lateral)

- Chat con **tool calling real**: `list_assets`, `get_asset`, `update_asset_text`, `update_asset_copy`, `get_insights`, `get_suggestions`, `propose_generation`, `propose_schedule`.
- **Conoce la propiedad**: habitaciones, servicios, check-in/out, ciudad (vía `pos/info`), el contenido del sitio web, y — con opt-in explícito del hotelero — **tarifas y disponibilidad reales**.
- Responde preguntas sobre las métricas ("¿qué me funcionó mejor este mes?") mirando datos reales.
- Puede acortar textos, proponer piezas o sugerir programaciones.

### Las reglas duras

- **Propone, nunca ejecuta**: ninguna acción con efecto externo (publicar, borrar, reprogramar) sale sin aprobación humana.
- **Nunca inventa precios**: todo precio sale de la API de tarifas.
- Respeta la voz de marca, incluido el "qué no decir nunca".
- **No genera imágenes con IA** (decisión de producto: un hotel se vende con sus fotos reales).

### Sugerencias reactivas

Se calculan con **reglas deterministas sobre las métricas** — el LLM solo redacta el texto y propone la acción, no inventa el insight.

### Generación por lote (backend)

El motor de generación de copy/piezas por campaña existe y funciona en el backend (`/generate`, `/campaigns`, con contexto de hotel + tarifas + promos vía OpenRouter), pero **la barra de generación se retiró de la UI**: hoy la pieza nace desde cero / desde promoción / subida, y el asistente puede *proponer* una generación. Comercialmente: "próximamente".

---

## 11. Transversales

- **Multi-tenant**: scope por `posId` + `companyId` de la sesión (nunca del querystring); autorización `authorizeCompanyPos` en el backend.
- **Acceso interno Pxsol** a cualquier propiedad, con badge visible y **auditoría de toda acción con efecto externo**.
- **Idiomas**: interfaz en **es / en / pt**; el idioma del contenido es independiente del de la interfaz.
- **Accesibilidad** como requisito: tablist con flechas, targets ≥ 44 px, `aria-live`, acciones siempre visibles, y alternativa por formulario a todo lo que se hace arrastrando.
- Tolerancia a configuración incompleta: si el servidor no tiene la clave de cifrado, la app lo avisa arriba en vez de fallar al final del OAuth.

---

## 12. Flujo típico de punta a punta

1. **Entrar** desde el menú del PMS → Inicio muestra el pulso de la cuenta.
2. **Marca**: "Importar de mi sitio web" (o cargar logo/paleta/tipografías), definir voz de marca; setear idiomas, zona horaria y link de reserva.
3. **Cuentas**: conectar Instagram (directo o vía Facebook), Facebook y TikTok — popup oficial, selección de activos, dot verde.
4. **Contenido**: crear pieza desde cero, **desde una promoción del PMS** o subiendo una foto/video.
5. **Editor**: plantilla → encuadre → filtro → título → "Aplicar mi marca" → guardar (genera el render) o descargar el .zip.
6. **Publicar**: compositor → caption + hashtags + primer comentario + link con UTM → preflight → publicar ahora o programar.
7. **Calendario**: ver la cola, reprogramar arrastrando, cancelar/reintentar.
8. **Analítica**: KPIs, mejores horarios, qué formato rinde; las sugerencias llevan de vuelta a crear o programar.
9. **Asistente**: consultas y ajustes por chat, siempre con aprobación humana.

---

## 13. El valor comercial, condensado

- **Conoce el hotel.** No es un Buffer genérico: el contexto se arma con las habitaciones, servicios, tarifas y contenido reales de la propiedad. El copy habla del hotel, no de "marketing".
- **Promoción del PMS → post en dos clics.** La pieza nace con nombre, descripción, vigencia e imagen. Nadie más puede ofrecerlo, porque nadie más tiene el PMS.
- **Ecosistema completo.** Brand kit importable del sitio web, fotos de la file-library, misma sesión y permisos. Cero herramientas externas, cero copiar-pegar, cero suscripciones adicionales.
- **Editor nivel Canva-lite dentro del PMS**, mobile-first (quien publica en un hotel suele estar parado en recepción con el teléfono).
- **Instagram sin página de Facebook**, el caso real que otras herramientas no resuelven.
- **Publicación seria**: cola con reintentos inteligentes, respeto del cupo de IG, errores con el motivo real, historial y borrado remoto.
- **IA con frenos**: propone y el humano aprueba; nunca inventa precios ni servicios.
- **Atribución preparada**: cada link sale con `utm_content` por pieza — la base para "esta publicación generó N reservas".
- **Multi-idioma real**: interfaz es/en/pt y contenido en varios idiomas.

---

## 14. Alcance: roadmap y exclusiones

### Próximamente (en el roadmap)

| Tema | Estado real |
|---|---|
| Generación de campañas con IA desde la UI | El backend existe (`/generate`, `/campaigns`); la barra se retiró del front. El asistente puede proponer una generación. |
| Carruseles (hasta 10 fotos) | El backend los publica; falta la UI para armarlos. |
| Atribución cerrada (post → N reservas) | El UTM ya se emite en cada post; el cierre del círculo es fase 2. |
| Geotag y menciones | El endpoint de búsqueda de lugares existe; falta el selector en el compositor. |
| Pool de fotos con búsqueda por tags | Endpoint `/photo-pool` en el backend; el editor usa la file-library directa. |
| Catálogo de plantillas más amplio | La galería está lista; el seed por formato es escaso aún. |
| Brand kit por propiedad (cadenas multi-marca) | Hoy es un kit por empresa; overrides por POS en fase 2. |

### Fuera del producto (por decisión)

- **Generación de imágenes con IA** — un hotel se vende con sus fotos reales.
- **Inbox de comentarios y mensajes directos.**
- **Pauta / anuncios pagos** — los formatos `ad_banner`, `ad_creative`, `event_cover`, `page_banner`, `profile_banner` existen **solo para descargar**, no se publican.
- **Editar el caption de un post ya publicado** y aprobación por roles.

### Condiciones externas (las que fijan fechas)

- **Meta**: publicar y leer insights para clientes que no sean testers exige **Business Verification + App Review** aprobado (permisos `pages_manage_posts`, `instagram_content_publish`, etc.). Plazo típico 2–6 semanas; trámite en curso. Pendientes del expediente: *Deauthorize callback URL* y *Data deletion request URL* (la política de privacidad ya se sirve en `web-builder-api.pxsol.com/privacy`).
- **TikTok**: sin la auditoría de la **Content Posting API**, solo se publica en privado (`SELF_ONLY`) o al inbox del creador. Además TikTok no permite borrar videos por API, no soporta primer comentario ni geotag, y sus métricas son limitadas (vistas, likes, comentarios, compartidos).
- **Plan de contingencia** previsto: salir en modo "generar, editar y descargar" con la publicación directa como "próximamente" si Meta se demora.

> Todo el flujo de **crear, editar, programar y descargar** funciona desde el primer día, sin depender de esas aprobaciones.

---

## 15. Piezas técnicas (referencia rápida)

| Capa | Dónde vive |
|---|---|
| Frontend | `apex/src/app/hotel-media/` (SPA del PMS) — shell `HotelMediaShell.tsx`, módulos `home/ content/ calendar/ analytics/ brand/ publish/ _components/editor/` |
| Backend | `editor/api/src/services/hotelMedia/` + `routes/Routers/hotelMediaRouter.ts` |
| Promos del PMS | `GET /v2/pug` (api2) — mismo recurso del módulo Promociones |
| Contexto del hotel para IA | `pos/info` (api1) + contenido del sitio del builder + tarifas (opt-in) |
| Fotos | file-library del PMS (CDN `files-p.pxsol.com`, con espejo S3 para CORS) |
| i18n | `apex/src/locales/modules/hotel_media_{es,en,pt}.json` |
| Video render | FFmpeg o Creatomate (flag de capacidad) |
| Generación IA | OpenRouter (`socialGenerationService.ts`) |
