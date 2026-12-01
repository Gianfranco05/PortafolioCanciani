# Boceto — Inicio

- Approval: approved (2026-12-01, by user)
- Revisión del boceto: 1
- Sistema de diseño: revisión 1 (aprobada el 2026-12-01)
- Pantalla: `/` (Inicio), escritorio y celular, modo oscuro y papel

## Cómo verlo

Abrir `index.html` en el navegador. `index.html?theme=paper` muestra el modo papel. Funcionan el botón de modo papel y la foto con efecto moneda.

## Capturas

- `previews/home-desktop-1440x900.png` — página completa en escritorio
- `previews/home-desktop-hero.png` — primera pantalla en escritorio
- `previews/home-mobile-390x844.png` — página completa en celular
- `previews/home-mobile-hero.png` — primera pantalla en celular
- `previews/home-paper-hero.png` — primera pantalla en modo papel

## Origen del contenido

- Conservado: `src/pages/Home.jsx`, `src/data/lab.js`, `src/components/PaperSection.jsx`.
- Proyectos destacados: resumen de `src/data/projects.js`.
- Bloque terminal: respuestas de `src/components/HiddenTerminal.jsx`.
- SyncTune: puntajes calculados con `src/lib/synctuneMatcher.js` sobre `src/data/synctuneCatalog.js`.
- FaceTrack y SIEM: datos de ejemplo, marcados como ilustración.
- Cifras: 7 proyectos, 4 demos, 19 tecnologías (listas de skills técnicas sin metodologías), 2 experiencias.

## Texto nuevo (requiere aprobación)

- "Cómo trabajo" y sus cinco pasos.
- Resúmenes de los tres proyectos destacados y "Ver los 7 proyectos".
- "abrir terminal", "demos para probar en vivo" y demás rótulos de las cifras.
- Cierre: "¿Hablamos?" / "Escribime y vemos en qué te puedo ayudar."

## Diferencias del boceto con la implementación

- Solo está en español; el sitio tendrá español e inglés.
- Los íconos de redes son letras; el sitio usa los de `react-icons`.
- La barra de navegación y el pie son una referencia: no cambian.
