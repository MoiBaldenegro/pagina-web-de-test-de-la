// Devuelve texto plano sin escapar: quien lo muestre debe usar textContent.
function createGreeting(name) {
  const trimmedName = name.trim();
  return trimmedName ? `¡Hola, ${trimmedName}!` : "¡Hola!";
}

// En el navegador es un script clásico (file:// bloquea los módulos ES);
// en Node se exporta para las pruebas.
if (typeof module !== "undefined") {
  module.exports = { createGreeting };
}
