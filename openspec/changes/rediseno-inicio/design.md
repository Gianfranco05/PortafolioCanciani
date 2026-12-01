# Design

## Context

SPA React 19 + Vite + Tailwind v4 + Framer Motion. El Inicio vive en `src/pages/Home.jsx` (textos, datos y JSX en un solo archivo). El modo papel invierte la escala `stone` y `white` con variables CSS, así que los componentes nuevos deben usar esas clases y no colores sueltos.

## Goals / Non-Goals

**Goals:** estructura tipo landing técnica, gráficos propios animados, contenido actual intacto, sin dependencias nuevas.

**Non-Goals:** rediseñar otras páginas, cambiar la paleta, copiar activos de la referencia, agregar métricas externas (estrellas de GitHub, descargas).

## Decisions

- **Componentes por sección** en `src/components/home/` (`HeroGraph`, `StatsBand`, `TechMarquee`, `FeatureProjects` + maquetas, `WorkCycle`, `SkillGrid`, `LabBento`, `ContactCta`). Los textos y datos se mueven a `src/data/home.js`.
- **Gráficos en SVG + HTML.** Los trazos animados usan `stroke-dasharray` en CSS; la marquesina, `@keyframes` en `index.css`. Framer Motion solo para entradas al hacer scroll. Alternativa descartada: librería de gráficos o Lottie (peso y dependencia).
- **Cifras derivadas** de `projects.js`, `lab.js`, `experience.js` y la lista de skills.
- **Movimiento reducido:** `useReducedMotion` en Framer y `@media (prefers-reduced-motion: reduce)` para las animaciones CSS.
- **Íconos:** `react-icons` ya instalados; sin logos de terceros nuevos.

## Risks / Trade-offs

- El Inicio queda más largo → cada sección con una sola idea y enlaces a la página completa.
- Bundle de Inicio más grande → es un chunk lazy; se mide con `npm run build` antes y después.
- El texto del ciclo "Cómo trabajo" es nuevo → requiere aprobación explícita en el boceto.

## UI Mockups

- Design system revision: 1 (aprobada el 2026-12-01)
- Decision: yes — 2026-12-01
- Mockups: `openspec/changes/rediseno-inicio/mockups/`
- Referencia aportada: https://arize.com/phoenix/ (solo estructura y tipo de movimiento)
- Approval: approved (2026-12-01, by user)
- Preview: rendered (2026-12-01, `mockups/previews/`)
- Visual verify: passed (2026-12-01, `mockups/verify/`). Revisado: `/` a 1440x900 (oscuro y papel), 390x844 (oscuro) y 360x800 (inglés, papel, movimiento reducido); sin errores de consola ni elementos fuera del ancho. Diferencia menor esperada: el aviso "tocá la foto" se oculta a los 5 segundos, como en la versión anterior.
