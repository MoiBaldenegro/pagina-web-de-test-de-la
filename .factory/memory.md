# Memoria de pagina-web-de-test-de-la

Decisiones, convenciones y aprendizajes que cualquier agente futuro debe conocer.
Agrega entradas cortas y fechadas; no borres las de otros salvo que ya no sean ciertas.

## Producto y stack

- 2026-12-24: la definición del producto está en `docs/vision.md`: una página estática de saludo para probar la fábrica. Mantenerla pequeña.
- 2026-12-24: HTML/CSS/JS sin framework ni dependencias; pruebas con `node --test`. Debe abrir con `file://`, así que no usar `<script type="module">`.
- 2026-12-24: la lógica va en `js/greeting.js` (script clásico con export condicional para Node) y el DOM en `js/app.js`. Detalle y motivos en `docs/architecture.md`.

## Backlog

- 2026-12-24: el MVP son solo 2 tareas (`docs/backlog.md`). Al terminar una, actualizar ahí su estado; no fragmentarlas más.

## Verificación en navegador

- 2026-12-24: para probar la interfaz sin dependencias funciona un `.mjs` temporal que lanza Chrome con `--headless=new --remote-debugging-port=0` y un `--user-data-dir` propio, lee el puerto en `DevToolsActivePort` y usa CDP con el `WebSocket` incluido en Node. Ponerlo en `.factory/outbox/` (ignorada por git), cerrar Chrome en un `finally` y borrarlo al terminar.

## Estado y estilos

- 2026-12-24: el MVP está completo y verificado: todo el alcance de `docs/vision.md` está marcado. Publicar en internet está fuera de alcance; requiere una decisión de la persona dueña.
- 2026-12-24: los colores son variables en `:root` de `styles.css` y cumplen contraste de 4.5:1; si se cambian, volver a medirlo. `overflow-wrap: anywhere` en `#greeting` evita el scroll horizontal con nombres largos: no quitarlo.
