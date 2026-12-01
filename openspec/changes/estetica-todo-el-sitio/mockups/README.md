# Bocetos — estética del Inicio en todo el sitio

Approval: approved (2026-12-01, by user)
Design system revision: 1
Fecha: 2026-12-01

## Cómo verlos

Abrir [index.html](index.html) en el navegador. El botón ✎ del menú (o agregar `?theme=paper`) muestra el modo papel.

## Pantallas

| Boceto | Ruta | Cambios principales |
|---|---|---|
| [projects.html](projects.html) | `/projects` | Encabezado con grafo de ramas, cifras, filtro rectangular, bloques alternados, cierre de contacto |
| [experience.html](experience.html) | `/experience` | Grafo docente, cifras, recorrido con árbol de materias, cierre |
| [lab.html](lab.html) | `/lab` | Ordenamiento animado, cifras, mosaico de demos, cierre |
| [facetrack.html](facetrack.html) | `/lab/facetrack` | Encabezado común, pipeline horizontal, visor tipo ventana, métricas en celdas |
| [synctune.html](synctune.html) | `/lab/synctune` | Pasos conectados, ranking en ventana, capturas en grilla |
| [siem.html](siem.html) | `/lab/siem` | Señales en línea, ataques y métricas en celdas, ventanas |
| [algoritmos.html](algoritmos.html) | `/lab/algoritmos` | Selector en celdas, gráfico y controles en una ventana |
| [contact.html](contact.html) | `/contact` | Grafo del mensaje, datos en celdas, formulario tipo ventana |
| [404.html](404.html) | `*` | Grafo con nodo desconectado y línea de terminal |

En todas: navegación con selectores rectangulares y pie en celdas. El Inicio no cambia. La pantalla de carga y la de error usan las mismas piezas (sin boceto propio).

## Textos nuevos a aprobar (ES; la versión en inglés se redacta al implementar)

- Sobretítulos: "Código y producto" (Proyectos), "Docencia" (Experiencia), "Hablemos" (Contacto, texto existente), "Error 404".
- Cifras: "proyectos", "tecnologías", "con demo en vivo", "con código público", "instituciones", "tecnologías y materias", "dando clases desde", "demos interactivas", "técnicas aplicadas".
- Rótulos de ventanas y gráficos: "portada", "en reposo", "en vivo", "vos", "formulario", "Email", "Ubicación".
- 404: "GET /ruta → 404".

## Fuentes

Contenido tomado de `src/data/`, de los textos de cada página y de los motores en `src/lib/` (los puntajes y métricas son resultados reales). Estilos: `design-system/tokens.css` y la base del boceto aprobado del Inicio.

## Capturas

`previews/<pantalla>-desktop.png` (1440 px), `-mobile.png` (390 px) y `-paper.png` (modo papel). No se suben al repositorio.

## Diferencias esperadas en la implementación

Los íconos y redes usan los íconos reales del sitio (en el boceto son trazos simplificados o iniciales). Los estados de las demos (cámara encendida, errores) mantienen su comportamiento actual con el mismo estilo.
