# Design

## Context

El Inicio (`rediseno-inicio`) define el lenguaje visual: `.home-grid`, `.surface`, grillas `gap-px`, botones rectangulares, `Reveal` y gráficos en SVG + CSS. El resto de las páginas usa fondo `stone-900`, títulos centrados con barra y tarjetas `rounded-2xl`. El modo papel redefine las variables `stone` y `white`, así que solo se usan esas clases.

## Goals / Non-Goals

**Goals:** una sola estética en todo el sitio, piezas compartidas en lugar de clases repetidas, mismo contenido y comportamiento.

**Non-Goals:** cambiar la paleta, el Inicio, las rutas, los motores de las demos, el envío del formulario, la terminal o agregar dependencias.

## Decisions

- **Piezas compartidas en `src/components/ui/`:** `PageShell` (fondo), `PageHeader` (sobretítulo, título, bajada y gráfico opcional), `Window` (panel con barra de título), `Chips`, `Metric` y clases comunes en `styles.js` (contenedor, celdas, botones, campos). `Reveal`, `MockFrame` y la franja de cifras se mueven ahí y el Inicio los importa desde la nueva ubicación. Alternativa descartada: copiar clases en cada página.
- **Gráficos de encabezado** en `src/components/graphics/`, decorativos (`aria-hidden`), con SVG y animaciones CSS en `index.css`: ramas de repositorio (Proyectos), recorrido docente (Experiencia), barras de ordenamiento ya existentes (Lab), envío de mensaje (Contacto) y nodo desconectado (404).
- **Proyectos:** bloques alternados. FaceTrack, SyncTune y SIEM reutilizan las maquetas del Inicio; los otros cuatro muestran su portada SVG dentro de `MockFrame`.
- **Demos:** un `DemoLayout` común (volver, encabezado, nota). Cada demo es una "ventana" con barra de título; las métricas van en grillas de celdas. Solo cambia el marcado y las clases, no el estado ni la lógica.
- **Cierre de contacto:** Proyectos, Experiencia y Lab reutilizan `ContactCta` con los textos actuales del Inicio.
- **Íconos:** el Lab sigue con `react-icons/lu`.

## Risks / Trade-offs

- Proyectos queda más largo que la grilla actual → el filtro sigue arriba y cada bloque es compacto.
- Tocar las demos puede romper algo (cámara, reproducción) → cambios solo de presentación y prueba manual de cada demo.
- Más animaciones → todas son CSS o `whileInView` y se apagan con movimiento reducido.

## UI Mockups

- Design system revision: 1 (aprobada el 2026-12-01)
- Decision: yes — 2026-12-01
- Mockups: `openspec/changes/estetica-todo-el-sitio/mockups/`
- Referencia aportada: el Inicio ya implementado (`rediseno-inicio`)
- Approval: approved (2026-12-01, by user)
- Preview: rendered (2026-12-01, `mockups/previews/`)
- Visual verify: differences (2026-12-01)

### Verificación visual (2026-12-01)

Revisado con el dev server en Chromium. Las capturas (`mockups/previews/` y `mockups/verify/`) quedan solo en la copia local, fuera del repositorio:

- 10 pantallas (Inicio y las 9 de los bocetos) a 1440x900 y 390x844, en ES oscuro y en modo papel; recorrido en inglés y con movimiento reducido.
- Pantallas de carga y de error, menú móvil, visor de FaceTrack con foto y con permiso de cámara denegado (simulado).
- Sin errores de consola ni pedidos fallidos al navegar; sin desborde horizontal a 1440, 390 y 360 px.

Corregido durante la verificación:

- major · modo papel · todas las pantallas: los títulos chicos (barras de ventana, rótulos del pie) salían en letra manuscrita y casi no se leían; el boceto los muestra en letra normal. Ahora usan `.ui-label`.
- minor · modo papel · pie: tapaba los renglones de la hoja.

Diferencias que quedan (blocker: ninguna; major: ninguna):

- minor · Proyectos: las maquetas de FaceTrack, SyncTune y SIEM son las del Inicio; algunos rótulos y filas difieren del boceto.
- minor · todas: íconos reales (`react-icons`) donde el boceto tenía marcadores (GH, in, IG, botón de modo papel).
- minor · todas: la barra de navegación es transparente arriba de todo (comportamiento previo); el boceto la mostraba con fondo y línea.
- minor · títulos: cambian algunos saltos de línea e interlineados.
- minor · modo papel: la letra manuscrita es Caveat (el boceto usó la de reemplazo) y los nodos de los gráficos tienen una sombra más marcada.

Corregido después, a pedido del owner (venía de antes de este change), en `Navbar.jsx`:

- Con el menú móvil abierto, el panel tapaba los botones de cerrar, idioma y modo papel. Ahora quedan por encima.
- Al abrirlo con la página scrolleada, la barra se iba fuera de pantalla porque le faltaba `top-0` y seguía al `body` fijado.

Probado a 375 px arriba de todo y con scroll: cambio de idioma con el menú abierto, cierre con el botón y posición de scroll conservada.

No verificado: teléfono real, webcam real, envío real a Formspree (se interceptó el pedido), Firefox y Safari, gesto táctil del código Konami.
