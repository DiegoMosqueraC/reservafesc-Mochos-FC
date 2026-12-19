const formulario = document.querySelector(".formulario");
const mensaje = document.querySelector("#mensaje");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nombreAula = document.querySelector("#aula").value;
  const personas = Number(document.querySelector("#personas").value);
  const aulaElegida = aulas.find((aula) => aula.nombre === nombreAula);

  if (!aulaElegida.libre) {
    mensaje.textContent = "Aula ocupada";
  } else if (personas > aulaElegida.capacidad) {
    mensaje.textContent = "Sin cupo";
  } else {
    mensaje.textContent = "Reserva enviada";
  }
});
