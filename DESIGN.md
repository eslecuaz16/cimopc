---
name: CIMOPC
description: Sistema de identidad visual para la Confederación Internacional de Motociclistas Oficiales y Policías de Caminos A.C.
colors:
  navy:        "#1B2B4B"
  navy-deep:   "#12213A"
  navy-light:  "#2a3f6e"
  gold:        "#B8963E"
  gold-light:  "#d4b060"
  cream:       "#f7f5f0"
  surface:     "#ffffff"
  border:      "#e5e5e5"
  border-soft: "#f5f5f5"
  ink:         "#404040"
  ink-muted:   "#525252"
  ink-faint:   "#737373"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(2rem, 5vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "normal"
  headline:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "normal"
  title:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "0.625rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.15em"
rounded:
  none: "0px"
  sm:   "2px"
  full: "9999px"
spacing:
  xs:        "8px"
  sm:        "12px"
  md:        "20px"
  lg:        "24px"
  section:   "clamp(3rem, 6vw, 5rem)"
  section-sm: "clamp(2rem, 4vw, 3rem)"
components:
  button-primary:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.navy-light}"
  button-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    padding: "8px 20px"
  button-gold-hover:
    backgroundColor: "{colors.gold-light}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    padding: "8px 20px"
  event-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
  pillar-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
  badge-gold:
    backgroundColor: "rgba(184,150,62,0.10)"
    textColor: "{colors.gold}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  badge-navy:
    backgroundColor: "rgba(27,43,75,0.10)"
    textColor: "{colors.navy}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
---

# Design System: CIMOPC

## 1. Overview

**Creative North Star: "La Placa"**

Este sistema visual deriva su lenguaje de la credencial oficial: el escudo de identificación policial. Navy como tela de uniforme; dorado como metal pulido; blanco como papel de parte oficial. Cada elemento tipográfico tiene el peso de texto grabado, no impreso. La jerarquía no se decora, se impone por tamaño y contraste de peso.

El sistema rechaza explícitamente la estética de club de motociclistas (fuego, cráneos, cursivas agresivas), la apariencia de landing page SaaS (métricas animadas, gradientes, tarjetas idénticas con iconos), y la torpeza gubernamental burocrática (tablas sin estilo, fuentes de sistema, colores apagados). La institución tiene más de treinta años. El diseño debe comunicar permanencia, no lanzamiento.

La estrategia de color es **Committed**: el navy cubre el 40-60% de las superficies clave (ribbon, hero, footer, secciones de delegaciones). El dorado opera como acento de alta precisión: aparece en eyebrows selectivos, el subrayado activo del nav, la banda institucional y los números de estadísticas. Su rareza es el punto.

**Key Characteristics:**
- Tipografía serif display con itálica para énfasis, no para decoración
- Superficies planas sin sombras decorativas; el color de fondo indica profundidad
- Bordes de 1px como delimitadores de componentes, nunca como franjas laterales de color
- Espaciado de sección fluido con `clamp()`, rítmico y no fijo
- Motion institucional: transiciones de estado únicamente, sin coreografía de entrada
- `text-wrap: balance` en todos los headings para evitar líneas huérfanas

## 2. Colors: La Paleta de la Placa

Una paleta de dos protagonistas (navy, dorado) sobre neutros limpios. Sin terciarios inventados.

### Primary

- **Navy Medianoche** (`#1B2B4B`): El color del cuerpo institucional. Fondo del ribbon, overlay del hero, pillar cards, footer. Nunca diluido para "elegancia"; su oscuridad es su autoridad.
- **Azul Profundo** (`#12213A`): Variante más oscura para secciones que necesitan mayor peso: fondo de HistoriaTimeline y GaleriaStrip. Nunca intercambiable con Navy Medianoche sin razón estructural.
- **Índigo de Guardia** (`#2a3f6e`): Exclusivamente para hover de superficies navy. No aparece en reposo.

### Secondary

- **Dorado de Placa** (`#B8963E`): El metal del escudo. Eyebrows activos (máximo 2 por página), subrayado del nav activo, GoldBand, números de estadísticas, ícono de CTA de texto. Su uso es escaso y deliberado; si aparece en más del 15% de la pantalla, hay exceso.
- **Latón Claro** (`#d4b060`): Hover del dorado únicamente. No aparece en estado de reposo.

### Neutral

- **Crema Oficial** (`#f7f5f0`): Fondo de encabezados de página y secciones alternas. No es un "papel cálido decorativo"; es el fondo de un parte oficial bajo luz de oficina.
- **Blanco de Superficie** (`#ffffff`): Superficies de tarjetas (EventCard, PillarCard, cards de historia). Diferencia del cream suficiente para definir jerarquía sin sombra.
- **Borde Estándar** (`#e5e5e5`): Delimitador de componentes en modo claro. 1px. No más grueso.
- **Tinta Principal** (`#404040`): Body text. No negro puro; el negro absoluto en texto largo genera fatiga visual.
- **Tinta Atenuada** (`#525252`): Texto secundario, descripción en cards.
- **Tinta Fantasma** (`#737373`): Metadata, lugares, fechas secundarias. Verificar siempre contraste sobre fondo claro (mínimo 4.5:1).

### Named Rules

**La Regla del Dorado Escaso.** El dorado aparece en máximo 2-3 puntos por pantalla. Si se ve en más elementos de los que se pueden contar con una mano, hay exceso. Su rareza comunica que señala algo específico: el foco activo, la acción principal, la credencial de identidad.

**La Regla del Navy Completo.** El navy no se diluye con opacidad para crear variantes de "tono suave". Las variantes reconocidas son navy-deep (oscuro) y navy-light (hover). `navy/50` o `navy/20` solo son aceptables en overlays fotográficos; nunca como color de superficie independiente.

## 3. Typography

**Display Font:** Cormorant Garamond (con Georgia, serif como fallback)
**Body Font:** DM Sans (con system-ui, sans-serif como fallback)

**Character:** Cormorant Garamond aporta la gravedad de un documento oficial grabado en metal; su itálica señala nombres propios y lemas, no énfasis decorativo. DM Sans provee legibilidad funcional sin personalidad excesiva: el tipo de una etiqueta de uniforme, no de una tarjeta de presentación de diseñador.

### Hierarchy

- **Display** (700, clamp(2rem 5vw 3rem), leading 1.1): H1 de páginas interiores y hero. Máximo 48px. Con `text-wrap: balance`. La itálica de Cormorant en una palabra del H1 es la única decoración tipográfica permitida a este nivel.
- **Headline** (700, 1.875rem / 30px, leading 1.2): H2 de secciones principales (Nosotros, Historia, Reglamento). `text-wrap: balance`.
- **Title** (700, 1.25rem / 20px, leading 1.3): H3 en cards (PillarCard, EventCard, HistoriaTimeline) y subtítulos de sección.
- **Body** (400, 0.875rem / 14px, leading 1.6): Párrafos de contenido. Máximo 65-75ch por línea. Color: ink (`#404040`) sobre fondo claro, `white/70` sobre navy.
- **Label** (600, 0.625rem / 10px, leading 1, tracking 0.15em, UPPERCASE): Eyebrows selectivos, fechas en cards, metadatos, badges. Solo texto corto: máximo 4 palabras. No en oraciones.

### Named Rules

**La Regla del Serif Reservado.** Cormorant Garamond es exclusivo de H1, H2, H3 y títulos de tarjetas. Nunca en body copy, labels o navegación. Si aparece en un párrafo, es un error.

**La Regla de la Itálica con Función.** La itálica de Cormorant señala exactamente una cosa por heading: el nombre del concepto fundacional ("*tradición*", "*interno*", "*Fuerza*"). No se usa para decoración general ni en más de una palabra por heading.

## 4. Elevation

Este sistema es **plano por defecto**. La profundidad se comunica mediante cambio de color de fondo, no mediante sombras. La secuencia de capas, de fondo a frente: navy-deep (secciones oscuras) → cream (encabezados de página) → white (superficies de tarjeta). Ninguna sombra decora el reposo.

La única excepción es `box-shadow: 0 1px 3px rgba(0,0,0,0.08)` en EventCard y PillarCard, y únicamente como señal de estado hover, no en reposo.

### Named Rules

**La Regla del Plano Institucional.** Si un componente necesita una sombra para "levantar" su jerarquía en reposo, el problema es de color, no de elevación. Corregir el color de fondo o el borde. Prohibido `box-shadow` decorativo en reposo.

**La Regla del Borde Único.** Un componente tiene borde o sombra. Nunca ambos como decoración simultánea (el patrón "ghost-card"). El borde superior de 7px en EventCard es estructural (identifica tipo de evento por color): es la excepción, no el patrón.

## 5. Components

### Buttons

Forma cuadrada y deliberada; `border-radius: 2px`. El botón de esta institución no tiene curvas amigables.

- **Primary** (navy `#1B2B4B`, texto blanco, padding 12px 24px): Acción principal en fondos claros (cream, white). Hover: `#2a3f6e`. Press: `scale(0.97)`. Focus: `ring-2 ring-gold ring-offset-2`.
- **Gold** (dorado `#B8963E`, texto blanco, padding 8px 20px): CTA en contexto oscuro o cuando el navy ya ocupa la superficie. Hover: `#d4b060`. Mismo press y focus que primary.
- **Outline** (fondo transparente, borde `rgba(255,255,255,0.4)`, texto blanco): Acción secundaria sobre fondos navy. Hover: `rgba(255,255,255,0.10)`.
- **Transición:** `transition: color 150ms, transform 150ms` con `ease-out`. Nunca `transition: all`.

### Badges / Chips

Pequeñas etiquetas de clasificación. `border-radius: 2px`, texto label (10px, 600, 0.15em tracking, UPPERCASE).

- **Gold** (fondo `rgba(184,150,62,0.10)`, texto `#B8963E`, borde `rgba(184,150,62,0.30)`): Tipo "nacional", "internacional".
- **Navy** (fondo `rgba(27,43,75,0.10)`, texto `#1B2B4B`, borde `rgba(27,43,75,0.20)`): Clasificación en modo claro.
- **Neutral** (fondo `#f5f5f5`, texto `#525252`, borde `#e5e5e5`): Estado inactivo o sin clasificación.

### Cards / Containers

Todos los bordes: `border-radius: 0px` o `2px`. Prohibido cualquier valor mayor a 4px en cards institucionales.

- **EventCard** (fondo blanco, borde `1px solid #e5e5e5`, borde superior `7px solid` en color de tipo, padding 20px): El borde superior de 7px es el único elemento que identifica tipo de evento visualmente. Su color varía: navy (nacional), gold (internacional), navy-mid (regional). Hover: `border-color: rgba(184,150,62,0.4)`.
- **PillarCard** (fondo blanco, borde `1px solid #f5f5f5`, padding 24px, hover borde `rgba(184,150,62,0.30)`): Contenedor de pilares institucionales. Sin sombra en reposo.
- **Sección oscura** (fondo navy `#1B2B4B` o navy-deep `#12213A`): Los items sobre fondo navy usan borde `rgba(255,255,255,0.10)` para delimitación interna.

### Inputs / Fields

- **Estilo:** borde `1px solid #e5e5e5`, fondo blanco, `border-radius: 2px`, padding 8px 12px, texto 14px.
- **Focus:** `border-color: #B8963E` (sin outline nativo; el borde de color es el indicador). Sin `box-shadow` de focus en el campo.
- **Label de campo:** texto 10px, tracking 0.1em, uppercase, color navy, semibold. Separación del campo: 4px.

### Navigation

- **Desktop:** fila horizontal centrada con separadores de 1px (`#e5e5e5`). Texto label (10px, 500, 0.15em). Color en reposo: `#737373`. Hover: `#1B2B4B`. Activo: `text-navy` + `border-bottom: 2px solid #B8963E`.
- **Mobile:** `<details>` nativo. Hamburger de 3 líneas que rota a X. `transition: transform 150ms ease-out`. Menú bajo el header en fondo blanco. Ítem activo: `bg-cream/80`, texto navy.
- **Sticky:** header con `position: sticky; top: 0; z-index: 50`. Fondo blanco + `box-shadow: 0 1px 2px rgba(0,0,0,0.05)` para separarlo del contenido al hacer scroll.

### GoldBand (componente signature)

Franja horizontal de 40px de altura en dorado `#B8963E`. Contiene entre 3 y 5 términos institucionales en label (10px, 600, 0.15em, blanco/80), separados por puntos circulares (`#ffffff/30`, 4px). Solo en modo desktop (`hidden md:block`). Aparece después del Header y al final del Hero como separador de sección.

### SectionLabel (eyebrow)

10px, 600, 0.15em tracking, UPPERCASE, color gold. `margin-bottom: 12px`. Máximo 2 usos por página. Prohibido en cada sección del sitio; solo donde el heading no tiene suficiente contexto por sí mismo (el texto de la etiqueta debe aportar información que el H2 no contiene).

## 6. Do's and Don'ts

### Do:

- **Do** usar navy como color primario de superficie en secciones de alto peso institucional (ribbon, hero, footer, delegaciones). El sistema es Committed; el navy debe estar presente en el 40-60% de las pantallas de alta densidad de información.
- **Do** reservar el dorado para máximo 2-3 puntos de foco por pantalla: eyebrow activo, subrayado de nav, CTA de texto. Su escasez es su poder.
- **Do** usar itálica de Cormorant Garamond en exactamente una palabra del H1/H2 para señalar el concepto fundacional del heading. Una sola.
- **Do** aplicar `text-wrap: balance` a todos los H1, H2 y H3, y `text-wrap: pretty` a párrafos de contenido largo.
- **Do** mantener el border-radius en 2px (`rounded-sm`) para todos los componentes interactivos. La forma cuadrada comunica función, no amabilidad.
- **Do** verificar contraste mínimo 4.5:1 para todo texto sobre fondo blanco o cream. `text-neutral-500` sobre blanco falla; usar `text-neutral-600` como mínimo.
- **Do** usar `focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2` en todos los elementos interactivos. El dorado como anillo de focus es coherente con el sistema.
- **Do** incluir `prefers-reduced-motion: reduce` para toda animación; colapsar a duración 0.01ms o cambiar a crossfade.

### Don't:

- **Don't** usar `border-left` o `border-right` mayor a 1px como acento de color en cards. El borde lateral de color es el anti-patrón explícito de esta categoría. El único borde grueso permitido es el `border-top` de 7px en EventCard, y únicamente como clasificador de tipo.
- **Don't** añadir `box-shadow` decorativo en reposo. Si un elemento necesita sombra para definir jerarquía visual, el color de fondo o borde es la solución correcta.
- **Don't** combinar `border: 1px solid` y `box-shadow` de blur ≥ 8px en el mismo componente. Elegir uno.
- **Don't** usar `border-radius` mayor a 4px en cards, secciones o inputs. El diseño institucional no tiene curvas de tarjeta de crédito ni esquinas "amigables".
- **Don't** añadir un `SectionLabel` eyebrow encima de cada sección del sitio. Es el scaffold de IA por defecto de 2023. El heading debe sostenerse por sí solo; el eyebrow aparece solo cuando aporta información que el H2 no contiene.
- **Don't** usar `transition: all`. Especificar siempre las propiedades exactas: `transition: color 150ms ease-out`, `transition: transform 200ms ease-out`.
- **Don't** diseñar con la estética de clubes de motociclistas: fuego, cráneos, tipografías script agresivas, paletas oscuras con rojo o naranja. CIMOPC es una confederación oficial, no un club de hobbyistas.
- **Don't** usar las convenciones visuales de landing pages SaaS: métricas con gradiente, glassmorphism, tarjetas idénticas con icono + heading + texto replicadas infinitamente, gradientes de texto.
- **Don't** diseñar con la estética burocrática gubernamental: tablas sin estilo, fuentes de sistema, grises apagados sin sistema. La institución tiene personalidad y recursos visuales propios.
- **Don't** usar texto menor a 10px en cualquier elemento funcional. El 8px y 9px son ilegibles para la audiencia objetivo (motociclistas y funcionarios, rango de edad amplio).
- **Don't** separar el texto del hero con em-dash (`—`). Usar coma, dos puntos o punto para separar el nombre de la institución de su descripción.
