# Landing Page con CSS Grid

Interfaz web adaptable construida con HTML5 semántico, CSS Grid y JavaScript puro, enfocada en composición asimétrica, tipografía fluida (`clamp()`) y navegación lateral interactiva.

- **Demo en vivo:** https://gabrielquintana-dev.github.io/grid-landing-page/
- **Código fuente:** https://github.com/gabrielquintana-dev/grid-landing-page

## Qué incluye

- Maquetación responsiva con **CSS Grid** y escalado fluido mediante `clamp()`.
- Panel de navegación lateral con control de foco y estructura semántica.
- Organización de estilos en `styles.css` y lógica de interfaz en `script.js`.

## Decisiones técnicas y aprendizajes

- Resolver transiciones entre escritorio y móvil manteniendo el orden visual del contenido.
- Gestionar apertura, cierre y retorno de foco en el menú sin depender de librerías externas.
- Mantener los archivos del proyecto en la raíz del repositorio para evitar errores `404` en despliegues estáticos.

## Mejoras pendientes

- Actualizar el nombre accesible del botón al alternar el panel lateral y reforzar los estados *hover*/*focus*.
- Revisar ajustes intermedios de cuadrícula y añadir comprobaciones rápidas de teclado.

## Nota de origen

Maquetación desarrollada a partir de las especificaciones visuales de un reto de Frontend Mentor, adaptada como pieza de portafolio.
