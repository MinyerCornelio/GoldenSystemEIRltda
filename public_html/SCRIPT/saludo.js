document.addEventListener('DOMContentLoaded', function () {
  let nombre = prompt("¿Cuál es tu nombre?", "Invitado");
  if (nombre !== null && nombre.trim() !== "") {
    alert("¡Bienvenido, " + nombre + "! Gracias por visitar Golden System EIRLtda.");
  } else {
    alert("¡Bienvenido! Gracias por visitar Golden System EIRLtda.");
  }
});


