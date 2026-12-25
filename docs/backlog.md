# Backlog del MVP

Dos tareas, en orden. Cubren todo el alcance de `docs/vision.md`; el diseño está en `docs/architecture.md`.

| Orden | Tarea | Prioridad | Depende de | Estado |
| --- | --- | --- | --- | --- |
| 1 | Página de saludo funcional con pruebas y README | p0 | — | Pendiente |
| 2 | Diseño adaptable, accesibilidad y verificación final | p1 | 1 | Pendiente |

## 1. Página de saludo funcional con pruebas y README

Deja el proyecto ejecutable de principio a fin, con estilos mínimos.

- [ ] Existen los archivos de la estructura de `docs/architecture.md`, sin dependencias en `package.json`.
- [ ] Al abrir `index.html` con `file://` se ven un encabezado con un saludo, el texto "Página de test de la fábrica" y un párrafo que explica que la construyó la Agentic Factory como prueba.
- [ ] Escribir "Ana" y pulsar "Saludar" o Enter muestra "¡Hola, Ana!" sin recargar la página.
- [ ] Con el campo vacío o solo con espacios se muestra "¡Hola!".
- [ ] Escribir `<img src=x onerror=alert(1)>` lo muestra literalmente: no crea ningún elemento ni ejecuta nada.
- [ ] La página tiene `lang="es"`, un `<label>` asociado al campo y el resultado en un elemento con `role="status"`.
- [ ] `node --test` pasa sin instalar nada y cubre: nombre normal, espacios en los extremos, vacío, solo espacios y texto con HTML.
- [ ] `README.md` explica qué es, cómo abrir la página y cómo correr las pruebas.

## 2. Diseño adaptable, accesibilidad y verificación final

Da a la página un aspecto sobrio y comprueba el MVP completo en un navegador real.

- [ ] A 360 px de ancho no hay scroll horizontal (`scrollWidth <= clientWidth` en el elemento raíz), tampoco al saludar a un nombre de 200 caracteres sin espacios.
- [ ] A 1280 px el contenido tiene un ancho máximo legible y está centrado.
- [ ] Con solo el teclado se llega al campo y al botón, el foco es visible en ambos y se puede obtener el saludo.
- [ ] El contraste del texto con su fondo es de al menos 4.5:1.
- [ ] Al abrir con `file://` y saludar, no hay errores en consola ni peticiones a otros servidores.
- [ ] `node --test` sigue pasando y no se agregan dependencias.
- [ ] Se comprueba cada punto del alcance de `docs/vision.md` y se marca como hecho solo si se cumple.

## Cobertura del alcance

| Punto de `docs/vision.md` | Tarea |
| --- | --- |
| Encabezado con saludo y "Página de test de la fábrica" | 1 |
| Párrafo explicativo | 1 |
| Campo, botón y "¡Hola, {nombre}!" sin recargar | 1 |
| Saludo genérico con nombre vacío | 1 |
| El nombre se muestra como texto | 1 |
| Móvil y escritorio | 2 |
| Accesibilidad básica | 1 (marcado) y 2 (teclado, foco, contraste) |
| Pruebas automáticas con un comando | 1 |
| README | 1 |

Lo que está fuera de alcance en `docs/vision.md` no tiene tareas aquí.
