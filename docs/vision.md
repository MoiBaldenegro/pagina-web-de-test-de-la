# Visión del producto

Fuente: issue #1. Idea original: "Pagina web de test de la fabrica, saludos".

## Problema

Hace falta un proyecto pequeño y real para comprobar que la Agentic Factory lleva una idea hasta un producto terminado (descubrimiento, planeación, construcción). El resultado debe poder verificarse de un vistazo.

## Usuarios

- **Principal:** quien opera la fábrica y quiere confirmar que el ciclo funciona.
- **Secundario:** cualquier persona a la que se le enseñe la página como muestra.

## Alcance del MVP

Una sola página web estática, en español:

- [x] Al abrir `index.html` se ve un encabezado con un saludo y el texto "Página de test de la fábrica".
- [x] Un párrafo corto explica que la página fue construida por la Agentic Factory como prueba.
- [x] Un campo de nombre y un botón "Saludar" muestran "¡Hola, {nombre}!" sin recargar la página.
- [x] Con el nombre vacío o solo con espacios se muestra un saludo genérico: "¡Hola!".
- [x] El nombre se muestra siempre como texto: escribir HTML no lo ejecuta ni lo interpreta.
- [x] Se usa bien en móvil (360 px, sin scroll horizontal) y en escritorio.
- [x] Es accesible en lo básico: `lang="es"`, campo con etiqueta, uso completo con teclado y resultado anunciado a lectores de pantalla.
- [x] Hay pruebas automáticas de la lógica del saludo, ejecutables con un comando.
- [x] El README explica cómo abrir la página y correr las pruebas.

## Fuera de alcance

- Backend, base de datos, cuentas y formularios que envíen datos.
- Guardar el nombre, analítica o cookies.
- Varios idiomas, varias páginas, blog o CMS.
- Panel con el estado real de la fábrica.
- Publicación en internet y dominio propio (ver supuestos).

## Supuestos

Los decidió el agente de descubrimiento; la persona dueña del proyecto puede corregirlos en el issue.

1. "Test de la fábrica" se refiere a probar la Agentic Factory, no a una fábrica industrial.
2. "Saludos" podía ser solo la despedida del mensaje; se aprovecha como función principal porque da una interacción mínima que probar.
3. No hay marca, logotipo ni textos obligatorios: diseño sobrio y propio.
4. Basta con que funcione en local. Al ser estática, podrá publicarse después en cualquier hosting (por ejemplo, GitHub Pages) sin cambiar el código.

## Stack elegido

- HTML, CSS y JavaScript sin framework, sin compilación y sin dependencias externas.
- Pruebas con el ejecutor incluido en Node.js (`node --test`).
- La página debe funcionar abriendo el archivo directamente (`file://`). Los navegadores bloquean ahí los módulos ES, así que el script debe cargarse como script clásico.

Motivo: es lo mínimo que cumple el alcance, y no requiere secretos, cuentas ni pagos.

## Criterios de éxito

- Todos los puntos del alcance están cumplidos y verificados.
- Las pruebas pasan en un clon limpio, sin instalar nada más que Node.js.
- La página carga sin errores en consola y sin peticiones a otros servidores.
- Una persona puede abrirla y obtener su saludo en menos de un minuto siguiendo el README.
