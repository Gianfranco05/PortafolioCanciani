# Design

## Context

`Projects.jsx` muestra los proyectos en bloques alternados (texto + maqueta o portada), con filtro por tecnología y animaciones de entrada. Las acciones (demo, código, "repo próximamente") y la elección de maqueta viven en esa página. El Inicio ya tiene una franja de tecnologías en movimiento continuo (`marquee-track` en `index.css`) con su regla de movimiento reducido.

## Goals / Non-Goals

**Goals:** ver todos los proyectos de un vistazo con tarjetas mínimas en movimiento y leer el detalle sin cambiar de página, con el mismo lenguaje visual del sitio.

**Non-Goals:** cambiar el encabezado, las cifras, el filtro, el cierre de contacto, las rutas, los datos de los proyectos o agregar dependencias. Sin ruta propia por proyecto: la ventana no cambia la dirección.

## Decisions

- **Fila en bucle con CSS:** una pista `flex` con el listado repetido dos veces y `animation: translateX(0 → -50%)` lineal e infinita, igual que la franja de tecnologías del Inicio. La velocidad es constante (alrededor de 40 px/s): la duración se calcula del ancho de una vuelta. Con la pista al doble de ancho no hay corte al reiniciar. Alternativa descartada: librería de carrusel (peso y accesibilidad por resolver).
- **Pocas tarjetas:** si una vuelta no llena el ancho (por el filtro), no se duplica ni se anima. Si hace falta, se repite el listado más de dos veces para que cubra el ancho.
- **Pausa y rueda:** sin botón de pausa. La fila se mueve con `requestAnimationFrame` (no con una animación CSS) para que la rueda del mouse pueda acelerarla (unos 560 px/s) o invertirla, con transición suave; el movimiento automático sigue hacia el último lado girado. Se detiene con hover, `:focus-within` y con la ventana abierta. La rueda solo se captura con el cursor sobre la fila; en el resto de la página el scroll es normal.
- **Tarjeta mínima:** `<button>` único de unos 220 px con el ícono (la portada de `image` recortada a la zona del ícono con `object-fit: cover`), el nombre y tres etiquetas más "+N". Sin resumen: no hay textos ni campos de datos nuevos. Las copias del bucle llevan `aria-hidden` y `tabIndex={-1}`.
- **Resalte:** `hover:scale-[1.06]`, borde más claro y luz radial (`spotlight`), con `z-index` mayor y espacio vertical en la fila para que no se recorte. Con movimiento reducido no se escala, solo se remarca.
- **Ventana de detalle** (`components/projects/ProjectDialog.jsx`): `role="dialog"` con `aria-modal` y `aria-labelledby`, capa con `backdrop-blur` y velo `bg-stone-950/60`, por encima del menú. Dos columnas en escritorio (maqueta o portada, texto) y una en celular, con scroll interno. Reutiliza `Chips`, `MockFrame`, las maquetas actuales (FaceTrack, SyncTune y SIEM) y los botones de `styles.js`.
- **Ampliación:** animación de layout compartido de Framer Motion (`layoutId`) entre tarjeta y ventana, para que la tarjeta se vea crecer; el contenido interno entra con un fundido. Con movimiento reducido, solo aparece.
- **Foco y teclado:** al abrir, el foco va al botón de cerrar; Tab queda atrapado; Esc y clic en el fondo cierran; flechas izquierda/derecha y botones pasan de proyecto; al cerrar vuelve el foco a la tarjeta.
- **Scroll de la página:** se bloquea con `overflow: hidden` en `html` compensando el ancho de la barra, en lugar del bloqueo con `position: fixed` del menú móvil, así no se pierde la posición.
- **Movimiento reducido:** sin animación ni copias; la fila es un contenedor con `overflow-x: auto` que se recorre a mano.
- **Estado:** `useState` en `Projects.jsx` (proyecto abierto, pausa y filtro). Sin estado global ni URL.

## Risks / Trade-offs

- Un elemento que se mueve solo dificulta hacer clic y leer → se detiene al acercar el cursor o el foco y hay botón de pausa.
- La animación de layout compartido puede deformar el texto durante la transición → se anima el contenedor y el contenido entra con fundido después.
- Las tarjetas con solo ícono, nombre y tecnologías muestran menos que los bloques actuales → el detalle completo queda a un clic.
- Al archivar `estetica-todo-el-sitio`, su requisito "Proyectos en bloques filtrables" contradice este change → al archivar, ese requisito se reemplaza por los de `projects-showcase`.

## UI Mockups

- Design system revision: 1 (aprobada el 2026-12-01)
- Decision: yes — 2026-12-02
- Mockups: `openspec/changes/proyectos-carrusel/mockups/`
- Referencia aportada: pedido del owner en la conversación (fila horizontal en movimiento de tarjetas chicas, detalle ampliado con fondo difuminado)
- Approval: approved (2026-12-02, by user)
- Preview: rendered (2026-12-02, `mockups/previews/`)
