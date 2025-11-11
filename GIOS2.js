// Mostrar/ocultar información adicional
const boton = document.getElementById("mostrarMas");
const texto = document.getElementById("textoExtra");
const form = document.getElementById("contactForm");

boton.addEventListener("click", () => {
  if (texto.style.display === "none") {
    texto.style.display = "block";
    form.style.display = "block";
    boton.textContent = "Mostrar menos información";
  } else {
    texto.style.display = "none";
    form.style.display = "none";
    boton.textContent = "Mostrar más información";
  }
});

// Validación simple de formulario
form.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const nombre = document.getElementById("nombre").value;
  const correo = document.getElementById("correo").value;
  const mensaje = document.getElementById("mensaje").value;
  
  if(nombre && correo && mensaje) {
    alert(`Gracias ${nombre}, tu mensaje ha sido enviado ✅`);
    form.reset();
  } else {
    alert("Por favor, completa todos los campos ⚠️");
  }
});