# Design system — Portafolio Gianfranco Canciani

- Mode: system-and-mockups
- Revision: 1
- Approval: approved (2026-12-01, by user)
- Decisión: 2026-12-01, elegida por el usuario

## Fuentes

- Auditoría del sitio actual: `src/index.css`, `src/pages/Home.jsx`, `src/lib/motion.js`, `src/lib/theme.js`, `public/favicon.svg`.
- Referencia de estructura y movimiento aportada por el usuario: https://arize.com/phoenix/ (no se usan sus activos, textos, logos, tipografías ni código).

## Qué se mantiene y qué cambia

| | Hoy | Revisión 1 |
|---|---|---|
| Paleta | stone + blanco, modo papel | igual |
| Fuente | Inter / system-ui; Caveat en modo papel | igual |
| Títulos | extrabold | grandes y livianos (300) |
| Superficies | tarjetas redondeadas separadas | celdas unidas por líneas finas sobre grilla de fondo, radios chicos |
| Gráficos | halos difusos | grafos, diagramas y maquetas en HTML/SVG |

## Archivos

- `brand.md` — nombre, tono, logo e imágenes.
- `brand.js` — nombre visible para las vistas locales (`[data-brand-name]`).
- `tokens.css` — color, tipografía, espaciado, radios, sombras, foco y movimiento (oscuro y papel).
- `components.html` — componentes y estados. Abrir en el navegador.
- `assets/` — `logo.svg`, `foto-perfil.jpg`.
- `previews/` — capturas 390x844 y 1440x900.

## Cómo reemplazar

- Nombre: constante en `brand.js`.
- Logo: pisar `assets/logo.svg` (y `public/favicon.svg` en el sitio).
- Valores visuales: `tokens.css`; si cambia uno compartido, subir `Revision` y volver a pedir aprobación.

## Decisiones abiertas

- Ninguna marcada `(TBD)`.
