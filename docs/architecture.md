# Arquitectura

Página estática de saludo definida en `docs/vision.md`: HTML, CSS y JavaScript sin dependencias ni compilación.
Este documento describe el diseño acordado; el código se construye con las tareas de `docs/backlog.md`.

## Estructura de archivos

```
index.html              Contenido, formulario y carga de estilos y scripts
styles.css              Estilos (móvil primero)
js/greeting.js          Lógica pura del saludo; no toca el DOM
js/app.js               Interfaz: conecta el formulario con la lógica
test/greeting.test.js   Pruebas de la lógica con node:test
package.json            "private": true, "type": "commonjs", script "test"; sin dependencias
README.md               Cómo abrir la página y correr las pruebas
```

## Componentes

### Lógica: `js/greeting.js`

Una función, `createGreeting(name)`, que recibe el texto del campo y devuelve el saludo:

| Entrada | Salida |
| --- | --- |
| `"Ana"` | `¡Hola, Ana!` |
| `"  Ana  "` | `¡Hola, Ana!` (recorta los extremos) |
| `""` o `"   "` | `¡Hola!` |
| `"<b>Ana</b>"` | `¡Hola, <b>Ana</b>!` (sin modificar ni escapar) |

La función no escapa HTML: la seguridad la da la interfaz al escribir el resultado como texto.

### Interfaz: `js/app.js`

- Escucha `submit` del formulario, así funcionan tanto el botón como Enter, y llama a `preventDefault()` para no recargar.
- Escribe el resultado con `textContent`, nunca con `innerHTML`.
- Va dentro de una función autoejecutable para no crear variables globales.
- No contiene reglas del saludo; si aparece una, va en `greeting.js`.

### Página: `index.html`

- `<html lang="es">`, `<meta charset="utf-8">` y `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- Campo con `<label>` asociado y botón "Saludar" dentro de un `<form>`.
- Resultado en un elemento con `role="status"`, presente y vacío desde la carga, para que los lectores de pantalla anuncien el cambio.
- Todos los recursos son locales y con rutas relativas (`js/app.js`, no `/js/app.js`): con `file://`, una ruta que empieza con `/` apunta a la raíz del disco.

## Carga de scripts con `file://`

Los navegadores bloquean los módulos ES en `file://`, así que no se usa `<script type="module">`, `import` ni `export`. Se cargan dos scripts clásicos, en este orden:

```html
<script src="js/greeting.js" defer></script>
<script src="js/app.js" defer></script>
```

`defer` respeta el orden y ejecuta los scripts con el DOM ya disponible.

El mismo `greeting.js` sirve en los dos entornos, sin copias:

- **Navegador:** al ser un script clásico, `createGreeting` queda como función global y `app.js` la usa.
- **Node:** al final del archivo se exporta solo si existe `module`, y la prueba la carga con `require("../js/greeting.js")`.

```js
if (typeof module !== "undefined") {
  module.exports = { createGreeting };
}
```

`createGreeting` es la única variable global del proyecto.

## Correr y probar

Disponible cuando se complete la tarea 1 del backlog:

- **Abrir la página:** doble clic en `index.html`. No necesita servidor.
- **Pruebas:** `node --test` (o `npm test`) en la raíz. Requiere solo Node.js, sin `npm install`.

Las pruebas automáticas cubren la lógica. La interfaz se verifica en un navegador real abriendo `index.html` con `file://`; no se agregan jsdom, Playwright ni otras dependencias al proyecto. Para 360 px hay que usar la emulación de dispositivo, porque la ventana del navegador puede tener un ancho mínimo mayor.

## Decisiones

| Decisión | Motivo |
| --- | --- |
| Scripts clásicos en lugar de módulos ES | Los módulos no cargan con `file://` |
| Lógica y DOM en archivos separados | Permite probar el saludo en Node sin simular un navegador |
| `textContent` para el resultado | El nombre nunca se interpreta como HTML |
| Sin dependencias, ni siquiera de desarrollo | Las pruebas deben pasar en un clon limpio solo con Node.js |
