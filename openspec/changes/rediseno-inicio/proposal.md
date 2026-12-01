# Proposal

## Why

El Inicio actual es una pila de bloques centrados: dice mucho, pero no muestra los proyectos ni la forma de trabajar. El owner quiere una estructura de landing técnica, como referencia https://arize.com/phoenix/, con animaciones y gráficos, sin perder nada del contenido actual.

## What Changes

- Nuevo orden y composición del Inicio:
  1. Hero en dos columnas: presentación, botones y redes a la izquierda con un bloque tipo terminal; a la derecha un grafo animado con la foto en el centro y las tecnologías como nodos.
  2. Franja de cifras reales calculadas desde los datos del sitio.
  3. Franja de tecnologías en desplazamiento continuo.
  4. Proyectos destacados en secciones alternadas, cada uno con una maqueta ilustrativa dibujada en HTML/SVG.
  5. Diagrama en ciclo "Cómo trabajo" (contenido nuevo, a aprobar en el boceto).
  6. Especialidades, skills técnicas y soft skills en grillas de celdas.
  7. Demos del Lab en mosaico.
  8. Dato curioso "Programo en papel" y cierre de contacto.
- Se conserva todo el contenido y los easter eggs actuales (moneda de la foto, modo papel, terminal, spotlight).
- Se mantiene la paleta actual (stone + blanco), ES/EN, modo papel y `prefers-reduced-motion`.
- Solo cambia la página de Inicio. Proyectos, Experiencia, Lab y Contacto quedan igual.

De la referencia se toma la **estructura y el tipo de movimiento**. No se copian sus textos, logos, imágenes, tipografías ni código. No se inventan testimonios, clientes ni métricas.

## Capabilities

### New Capabilities
- `home-landing`: composición, contenido, animaciones y accesibilidad de la página de Inicio.

### Modified Capabilities

Ninguna.

## Impact

- `src/pages/Home.jsx` se divide en componentes bajo `src/components/home/`.
- `src/index.css`: animaciones CSS globales (marquesina, trazos del grafo).
- Sin dependencias nuevas (Framer Motion + SVG + CSS).
- Documentación: `AGENTS.md`, `CHANGES.md`, `README.md`.
