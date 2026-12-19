const lista = document.querySelector("#lista-aulas");

function mostrar(listaDeAulas) {
  lista.textContent = "";

  listaDeAulas.forEach(function (aula) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";

    const titulo = document.createElement("h3");
    titulo.textContent = "Aula " + aula.nombre;

    const info = document.createElement("p");
    const estado = aula.libre ? "Libre" : "Ocupada";
    info.textContent = "Capacidad: " + aula.capacidad + " puestos · " + estado;

    const enlace = document.createElement("a");
    enlace.href = "reserva.html";
    enlace.className = "boton";
    enlace.textContent = "Reservar";

    tarjeta.append(titulo, info, enlace);
    lista.append(tarjeta);
  });
}

mostrar(aulas);