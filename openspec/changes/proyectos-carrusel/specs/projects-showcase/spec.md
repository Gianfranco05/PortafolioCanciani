# Spec Delta

## Purpose

Permite ver todos los proyectos como tarjetas chicas en una fila que se mueve sola y abrir el detalle de uno sin salir de la página.

## ADDED Requirements

### Requirement: Fila en movimiento continuo
La página de Proyectos SHALL listar los proyectos en una sola fila horizontal de tarjetas que se desplaza de forma continua, fluida y en bucle, sin saltos al reiniciar. MUST NOT apilar los proyectos en vertical.

#### Scenario: Movimiento
- **WHEN** la página de Proyectos está visible sin interacción
- **THEN** la fila avanza sola y vuelve a empezar sin que se note el corte

#### Scenario: Pocos proyectos
- **WHEN** el filtro deja tan pocos proyectos que caben en el ancho de la pantalla
- **THEN** la fila queda quieta

### Requirement: Pausa y rueda del mouse
La fila SHALL detenerse mientras el cursor está sobre ella, mientras una tarjeta tiene el foco del teclado y mientras la ventana de detalle está abierta. Con el cursor sobre la fila, girar la rueda del mouse SHALL desplazarla a mayor velocidad que la normal, hacia adelante o hacia atrás según el sentido del giro, sin desplazar la página.

#### Scenario: Pasar el cursor
- **WHEN** el cursor entra en la fila
- **THEN** la fila se detiene y retoma desde el mismo punto al salir

#### Scenario: Rueda hacia abajo o hacia arriba
- **WHEN** se gira la rueda sobre la fila
- **THEN** la fila avanza o retrocede a mayor velocidad que la normal mientras dure el giro, y la página no se desplaza

### Requirement: Tarjeta mínima
Cada tarjeta SHALL ser chica y mostrar solo el ícono del proyecto, su nombre y como máximo tres tecnologías con la cantidad de las restantes. Toda la tarjeta SHALL ser un único control accesible por teclado.

#### Scenario: Proyecto con muchas tecnologías
- **WHEN** un proyecto tiene diez tecnologías
- **THEN** la tarjeta muestra tres y "+7"

#### Scenario: Copias del bucle
- **WHEN** la fila repite las tarjetas para el bucle
- **THEN** las copias no se anuncian a lectores de pantalla ni reciben foco

### Requirement: Resalte al pasar el cursor
Al pasar el cursor, la tarjeta SHALL agrandarse un poco y remarcarse, sin tapar ni mover a las demás.

#### Scenario: Hover
- **WHEN** el cursor está sobre una tarjeta
- **THEN** la tarjeta crece levemente, su borde y luz se acentúan y queda por encima de las vecinas

### Requirement: Detalle ampliado
Al elegir una tarjeta, el sitio SHALL abrir una ventana encima de la misma página, con el fondo difuminado y sin cambiar la ruta ni el scroll de la página, que muestre la maqueta o portada, la descripción completa, todas las tecnologías y las acciones del proyecto.

#### Scenario: Abrir
- **WHEN** se elige la tarjeta de un proyecto
- **THEN** la tarjeta se amplía en una ventana con el detalle y la dirección del navegador no cambia

#### Scenario: Proyecto sin repositorio
- **WHEN** el proyecto no tiene repositorio publicado
- **THEN** la ventana muestra el aviso de repositorio próximamente

### Requirement: Cierre y navegación de la ventana
La ventana SHALL cerrarse con el botón de cerrar, con Esc o tocando el fondo, y SHALL permitir pasar al proyecto anterior o siguiente del listado visible. Al cerrar, el foco SHALL volver a la tarjeta de origen y la fila SHALL reanudarse si no está pausada.

#### Scenario: Cerrar con Esc
- **WHEN** se presiona Esc con la ventana abierta
- **THEN** la ventana se cierra y la tarjeta que la abrió recupera el foco

#### Scenario: Pasar al siguiente
- **WHEN** se presiona siguiente en la ventana
- **THEN** se muestra el proyecto siguiente del listado visible

### Requirement: Accesibilidad de la ventana
La ventana SHALL declararse como diálogo modal con título, mantener el foco dentro mientras está abierta y bloquear el scroll de la página sin que esta se desplace al abrir o cerrar.

#### Scenario: Teclado
- **WHEN** la ventana está abierta y se presiona Tab repetidamente
- **THEN** el foco recorre solo los controles de la ventana

### Requirement: Filtro y contenido conservados
El filtro por tecnología, su conteo y la opción de quitarlo SHALL seguir funcionando sobre la fila. Todo el texto SHALL estar en español e inglés y MUST NOT incluir datos que no figuren en los datos del proyecto.

#### Scenario: Filtrar
- **WHEN** se elige una tecnología
- **THEN** la fila muestra solo los proyectos que la usan, con el conteo

#### Scenario: Sin resultados
- **WHEN** ningún proyecto usa la tecnología elegida
- **THEN** se muestra el mensaje de lista vacía

### Requirement: Temas, movimiento y tamaños
La página SHALL verse correctamente en modo oscuro y papel y sin desborde horizontal de la página desde 360 px de ancho. Con `prefers-reduced-motion`, la fila SHALL quedar quieta y poder recorrerse a mano, las tarjetas no se agrandan al pasar el cursor y la ventana aparece sin animación de ampliación.

#### Scenario: Movimiento reducido
- **WHEN** el sistema pide reducir el movimiento
- **THEN** la fila no se mueve sola, se recorre deslizando, y la tarjeta solo se remarca al pasar el cursor
