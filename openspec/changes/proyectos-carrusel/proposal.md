# Proposal

## Why

Proyectos muestra los siete proyectos en una lista vertical larga, con la descripción completa de cada uno. Para recorrerlos hay que hacer mucho scroll y cuesta compararlos. Una fila de tarjetas chicas que se mueve sola permite ver todos de un vistazo y leer el detalle solo del que interesa.

## What Changes

- El listado de Proyectos pasa de bloques apilados a una **fila horizontal de tarjetas chicas en movimiento continuo y fluido**. Cada tarjeta muestra solo el ícono del proyecto, el nombre y sus tecnologías.
- Al pasar el cursor, la fila se detiene y la tarjeta se agranda un poco y se remarca. También se detiene con el foco del teclado, con la ventana abierta y con un botón de pausa.
- Al elegir una tarjeta se **amplía en una ventana sobre la misma página** (sin cambiar de ruta) con el fondo difuminado, y muestra el detalle completo: maqueta o portada, descripción, todas las tecnologías y las acciones (demo y código).
- La ventana se cierra con el botón, con Esc o tocando el fondo, y permite pasar al proyecto anterior o siguiente sin cerrarla.
- La página se mantiene igual en lo demás: encabezado, cifras, filtro por tecnología, cierre de contacto, ES/EN y modo papel.
- Sin textos ni datos nuevos por proyecto: las tarjetas usan nombre, ícono y tecnologías que ya existen.

## Capabilities

### New Capabilities

- `projects-showcase`: fila en movimiento de tarjetas chicas y ventana de detalle de los proyectos.

### Modified Capabilities

Ninguna en `openspec/specs/`. El requisito "Proyectos en bloques filtrables" del change `estetica-todo-el-sitio` (todavía sin archivar) queda reemplazado por este; ver `design.md`.

## Impact

- `src/pages/Projects.jsx` (listado).
- Componentes nuevos en `src/components/projects/` (fila, tarjeta y ventana de detalle) y animaciones en `src/index.css`.
- Sin dependencias nuevas ni cambios en `projects.js`. La ruta `/projects` y los enlaces existentes no cambian.
