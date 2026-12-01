# Spec Delta

## Purpose

Garantiza que todas las páginas del portafolio compartan la misma estructura y estética, sin perder contenido, accesibilidad ni funciones.

## ADDED Requirements

### Requirement: Estructura visual común
Todas las páginas distintas del Inicio SHALL usar el fondo con grilla, un encabezado con sobretítulo, título y bajada, y grillas o paneles de bordes finos con la paleta actual.

#### Scenario: Recorrido por el menú
- **WHEN** una persona pasa del Inicio a Proyectos, Experiencia, Lab y Contacto
- **THEN** cada página muestra el mismo fondo, tipografía de títulos, botones y etiquetas

### Requirement: Contenido conservado
Cada página SHALL conservar sus textos, datos, enlaces, botones y capturas actuales en español e inglés.

#### Scenario: Cambio de idioma
- **WHEN** se alterna ES/EN en cualquier página
- **THEN** todo el texto visible cambia de idioma, incluidos los elementos nuevos

### Requirement: Cifras verdaderas
Las cifras mostradas en encabezados y franjas SHALL calcularse a partir de los datos del sitio y MUST NOT incluir métricas inventadas.

#### Scenario: Nuevo proyecto
- **WHEN** se agrega un proyecto a los datos
- **THEN** las cifras de Proyectos reflejan el nuevo total

### Requirement: Proyectos en bloques filtrables
La página de Proyectos SHALL mostrar cada proyecto como un bloque con gráfico, descripción completa, tecnologías y sus acciones, y SHALL mantener el filtro por tecnología.

#### Scenario: Filtrar
- **WHEN** se elige una tecnología
- **THEN** quedan solo los proyectos que la usan, con el conteo y la opción de quitar el filtro

#### Scenario: Proyecto sin repositorio
- **WHEN** un proyecto no tiene repositorio publicado
- **THEN** muestra el aviso de repositorio próximamente

### Requirement: Demos sin cambios de comportamiento
Las demos del Lab SHALL conservar sus controles, resultados, mensajes de error y notas sobre qué es real.

#### Scenario: Uso de una demo
- **WHEN** se usa cualquiera de las cuatro demos
- **THEN** produce los mismos resultados que antes del cambio de estilo

### Requirement: Formulario y easter eggs conservados
La página de Contacto SHALL conservar la validación, el envío, los estados de éxito y error, el botón de WhatsApp y los easter eggs del sitio.

#### Scenario: Envío con campos vacíos
- **WHEN** se envía el formulario vacío
- **THEN** cada campo muestra su mensaje de error

### Requirement: Temas, movimiento y tamaños
Todas las páginas SHALL verse correctamente en modo oscuro y modo papel, detener las animaciones decorativas con `prefers-reduced-motion` y no desbordar horizontalmente desde 360 px de ancho.

#### Scenario: Movimiento reducido
- **WHEN** el sistema pide reducir el movimiento
- **THEN** los gráficos decorativos se muestran estáticos y completos

#### Scenario: Pantalla angosta
- **WHEN** se abre cualquier página a 360 px de ancho
- **THEN** no aparece desplazamiento horizontal de la página
