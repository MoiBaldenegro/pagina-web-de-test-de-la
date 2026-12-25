# Handoff

Estado en que quedó la última corrida y qué sigue. Cada corrida lo reescribe al terminar.

- Última corrida (2026-12-24, issue #4, construcción): se hizo la tarea 2 del backlog: diseño adaptable, foco y contraste en `styles.css`. No cambiaron ni el HTML ni el JavaScript.
- Estado: MVP completo. `node --test` pasa (5 pruebas). En Chrome con `file://`, a 360 y 1280 px, se comprobó: sin scroll horizontal (también con 200 caracteres sin espacios), contenido centrado de 640 px como máximo, uso con teclado y foco visible, contraste mínimo de 6.7:1, saludo normal, vacío y con HTML, sin recargas, errores en consola ni peticiones externas. No se probó con un lector de pantalla real, solo el árbol de accesibilidad de Chrome (`status` con anuncio `polite`).
- Siguiente paso: ninguno pendiente en el backlog. Cualquier ampliación (por ejemplo, publicar la página) necesita que la persona dueña cambie el alcance.
