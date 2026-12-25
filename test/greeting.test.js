const test = require("node:test");
const assert = require("node:assert/strict");
const { createGreeting } = require("../js/greeting.js");

test("saluda por su nombre", () => {
  assert.equal(createGreeting("Ana"), "¡Hola, Ana!");
});

test("recorta los espacios de los extremos y conserva los interiores", () => {
  assert.equal(createGreeting("  Ana María  "), "¡Hola, Ana María!");
});

test("usa el saludo genérico con el nombre vacío", () => {
  assert.equal(createGreeting(""), "¡Hola!");
});

test("usa el saludo genérico con solo espacios", () => {
  assert.equal(createGreeting("   "), "¡Hola!");
});

test("devuelve el texto con HTML sin modificarlo", () => {
  assert.equal(
    createGreeting("<img src=x onerror=alert(1)>"),
    "¡Hola, <img src=x onerror=alert(1)>!"
  );
});
