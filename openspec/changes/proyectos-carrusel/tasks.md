# Tasks

Criterios visuales: `mockups/` aprobados (ver `design.md`, UI Mockups).

## 1. Fila de tarjetas

- [x] 1.1 Crear `components/projects/ProjectCard.jsx` (tarjeta mínima: ícono, nombre y tecnologías; un solo control)
- [x] 1.2 Crear `components/projects/ProjectMarquee.jsx` con el bucle CSS, pausa con hover, foco y botón, y velocidad constante
- [x] 1.3 Agregar las animaciones y la regla de movimiento reducido en `index.css`
- [x] 1.4 Reemplazar los bloques de `Projects.jsx` por la fila, conservando encabezado, cifras, filtro, aviso de lista vacía y cierre; fila quieta con pocos proyectos

## 2. Detalle

- [x] 2.1 Crear `components/projects/ProjectDialog.jsx` (ventana modal con fondo difuminado, detalle completo y acciones)
- [x] 2.2 Ampliación desde la tarjeta con layout compartido y alternativa sin animación
- [x] 2.3 Cierre con botón, Esc y fondo; anterior/siguiente; foco atrapado y devuelto; bloqueo de scroll sin salto

## 3. Verificación

- [x] 3.1 `npm run lint`, `npm run build` y `openspec validate proyectos-carrusel --strict`
- [x] 3.2 Comparar con los bocetos en escritorio y celular, modo oscuro y papel, ES/EN, teclado y movimiento reducido; consola sin errores y sin desborde a 360 px
- [x] 3.3 Probar filtro (incluida la fila quieta con pocos proyectos), la pausa, cada proyecto (con y sin demo o repositorio), abrir/cerrar/navegar y el menú móvil

## 4. Documentación

- [x] 4.1 Actualizar `AGENTS.md`, `README.md` y `CHANGES.md`
- [x] 4.2 Registrar intervalos de trabajo en `usage-log.md`
