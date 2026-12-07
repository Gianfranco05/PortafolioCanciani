# Bocetos — Proyectos (fila en movimiento)

Design system revision: 1
Approval: approved (2026-12-02, by user)

## Pantallas

| Archivo | Qué muestra |
|---|---|
| `projects.html` | Página de Proyectos con la fila de tarjetas chicas en movimiento continuo |
| `projects.html?open=<id>` | Ventana de detalle abierta (ids: `detector-rostros`, `synctune`, `ecommerce-componentes`, `ecommerce-alimentos`, `gestion-personal-web`, `gestion-personal-mobile`, `siem-ml`) |
| `projects.html?filter=React%20Native` | Filtro aplicado (pocos proyectos → fila quieta) |
| `projects.html?theme=paper` | Modo papel |
| `projects.html?paused=1` | Fila pausada (para capturas) |

## Cómo verlos

```powershell
start openspec\changes\proyectos-carrusel\mockups\projects.html
```

## Comportamiento mostrado

- **Tarjetas mínimas** (220 px): ícono, nombre y hasta tres tecnologías + "+N". Sin resumen ni textos nuevos.
- **Movimiento**: la fila avanza sola, lineal, ~40 px/s, en bucle sin corte.
- **Hover**: la fila se detiene y la tarjeta crece ~7 % con borde y luz más marcados, por encima de las vecinas. Al salir, retoma donde estaba.
- **Pausa**: también con el foco del teclado, con la ventana abierta y con el botón "Pausar movimiento" / "Reanudar movimiento" (`aria-pressed`).
- **Clic**: la tarjeta se amplía en una ventana sobre la misma página, fondo difuminado, sin cambiar de ruta. Cierra con X, Esc o fondo; flechas para anterior/siguiente; el foco vuelve a la tarjeta.
- **Pocos proyectos** (filtro): la fila queda quieta.
- **Movimiento reducido**: sin animación ni copias, la fila se recorre a mano, sin escala al pasar el cursor, la ventana aparece sin animación.

## Diferencias previstas con la implementación

- La ventana usa la portada del proyecto; la real usará las maquetas de FaceTrack, SyncTune y SIEM donde existan.
- El botón de pausa y los rótulos de la ventana se agregan en ES/EN.

## Capturas (`previews/`)

`projects-desktop.png`, `projects-mobile.png`, `projects-paper.png`, `hover.png`, `detail-desktop.png`, `detail-mobile.png`, `detail-paper.png`, `detail-animado.png`, `filter-react-native.png`.

Verificado con Playwright (1440, 390 y 360 px): velocidad ≈41 px/s, hover 1,07×, pausa por hover/botón/ventana, foco atrapado y devuelto, filtros, movimiento reducido, sin desborde y sin errores de consola.
