## ADDED Requirements

### Requirement: Estructura de secciones del Inicio
La página de Inicio SHALL presentar, en este orden: hero, cifras, franja de tecnologías, proyectos destacados, ciclo de trabajo, especialidades y skills, demos del Lab, dato curioso y cierre de contacto.

#### Scenario: Recorrido completo
- **WHEN** una persona abre `/` y recorre la página
- **THEN** encuentra todas las secciones en el orden indicado

### Requirement: Contenido conservado
El Inicio SHALL conservar la presentación, los botones "Explorar Proyectos" y "Descargar CV", las redes, las especialidades, las skills técnicas y blandas, las demos del Lab, la foto con efecto moneda y el botón de modo papel.

#### Scenario: Easter egg de la foto
- **WHEN** se toca la foto en el centro del grafo
- **THEN** gira como una moneda y muestra el reverso "GC"

### Requirement: Datos verdaderos
Las cifras SHALL calcularse a partir de los datos del sitio. El Inicio MUST NOT mostrar testimonios, clientes ni métricas inventadas, y las maquetas de proyectos SHALL presentarse como ilustraciones.

#### Scenario: Se agrega un proyecto
- **WHEN** se agrega un proyecto a `src/data/projects.js`
- **THEN** la cifra de proyectos refleja el nuevo total sin editar la página

### Requirement: Animaciones accesibles
Las animaciones decorativas SHALL detenerse cuando el sistema pide `prefers-reduced-motion`, y los gráficos decorativos SHALL ocultarse a los lectores de pantalla.

#### Scenario: Movimiento reducido
- **WHEN** el sistema tiene activado "reducir movimiento"
- **THEN** el grafo, la franja de tecnologías y el ciclo se muestran estáticos y completos

### Requirement: Idioma, tema y tamaños
Todo texto visible SHALL existir en español e inglés, el Inicio SHALL verse correctamente en modo oscuro y en modo papel, y MUST NOT producir desplazamiento horizontal entre 360 px y 1440 px de ancho.

#### Scenario: Celular en inglés y modo papel
- **WHEN** se abre el Inicio a 390 px de ancho, en inglés y en modo papel
- **THEN** todo el texto está en inglés, se lee sobre el fondo claro y no hay desplazamiento horizontal

### Requirement: Rendimiento
El rediseño MUST NOT agregar dependencias nuevas ni cargar recursos externos adicionales.

#### Scenario: Build de producción
- **WHEN** se ejecuta `npm run build`
- **THEN** `package.json` no tiene dependencias nuevas
