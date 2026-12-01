# Proposal

## Why

El Inicio ya tiene la estructura tipo landing técnica y las demás páginas quedaron con el diseño anterior (títulos centrados con barra, tarjetas redondeadas, fondo liso). Al navegar, el sitio parece dos sitios distintos.

## What Changes

- Todas las páginas adoptan el lenguaje del Inicio: fondo con grilla, encabezado con sobretítulo y título liviano, grillas de celdas de bordes finos, botones y etiquetas rectangulares, entradas al hacer scroll y gráficos propios animados.
- Proyectos, Experiencia y Lab suman un gráfico decorativo en el encabezado y una franja de cifras calculadas desde los datos.
- Proyectos pasa de tarjetas en tres columnas a bloques alternados de texto y gráfico, con el mismo filtro por tecnología.
- Las cuatro demos del Lab comparten encabezado, nota y paneles; su funcionamiento no cambia.
- Contacto, 404, pie, navegación, pantalla de carga y pantalla de error se ajustan al mismo estilo.
- Proyectos, Experiencia y Lab terminan con el mismo cierre de contacto del Inicio.
- Se mantiene todo el contenido, la paleta, ES/EN, el modo papel, la preferencia de movimiento reducido y los easter eggs.
- El Inicio no cambia.

## Capabilities

### New Capabilities

- `site-visual-style`: estructura visual común de todas las páginas y las garantías de contenido, accesibilidad y funcionamiento que la acompañan.

### Modified Capabilities

Ninguna. Los requisitos de navegación móvil, carga diferida, transiciones, errores y datos estructurados se mantienen.

## Impact

- `src/pages/` (Projects, Experience, Lab, Contact, NotFound y las cuatro demos).
- `src/components/` (Navbar, Footer, Loading, ErrorBoundary y componentes compartidos nuevos).
- `src/index.css`.
- Sin dependencias nuevas. Sin cambios en `src/lib/` de los motores de las demos ni en el envío del formulario.
