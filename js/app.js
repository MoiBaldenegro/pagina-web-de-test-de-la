(function () {
  const form = document.getElementById("greeting-form");
  const nameInput = document.getElementById("name");
  const greeting = document.getElementById("greeting");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    greeting.textContent = createGreeting(nameInput.value);
  });
})();
