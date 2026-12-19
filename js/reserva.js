// reserva.js
// Lógica del formulario de reservas. Usa AULAS, FRANJAS, buscarAula,
// obtenerReservas y guardarReservas, que vienen de datos.js.

const formulario = document.querySelector(".formulario");
const campoAula = document.getElementById("aula");
const campoFecha = document.getElementById("fecha");
const campoFranja = document.getElementById("franja");
const campoPersonas = document.getElementById("personas");
const mensaje = document.getElementById("mensaje");

// Devuelve la fecha de hoy en formato AAAA-MM-DD (el mismo que usa <input type="date">).
function fechaDeHoy() {
    const hoy = new Date();
    const anio = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, "0");
    const dia = String(hoy.getDate()).padStart(2, "0");
    return anio + "-" + mes + "-" + dia;
}

// Muestra un mensaje debajo del formulario. tipo puede ser "error" o "exito".
function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = tipo;
}

// Ajusta el máximo de personas según la capacidad del aula elegida.
function actualizarCapacidad() {
    const aula = buscarAula(campoAula.value);
    if (aula) {
        campoPersonas.max = aula.capacidad;
        campoPersonas.placeholder = "Máximo " + aula.capacidad;
    }
}

// Revisa si ya existe una reserva para la misma aula, fecha y franja.
function estaOcupada(codigoAula, fecha, franja) {
    const reservas = obtenerReservas();
    return reservas.some(function (reserva) {
        return reserva.aula === codigoAula &&
               reserva.fecha === fecha &&
               reserva.franja === franja;
    });
}

// Valida los datos y devuelve un texto de error, o una cadena vacía si todo está bien.
function validar(datos) {
    const aula = buscarAula(datos.aula);

    if (!aula) {
        return "Selecciona un aula válida.";
    }
    if (!datos.fecha) {
        return "Selecciona una fecha.";
    }
    if (datos.fecha < fechaDeHoy()) {
        return "No puedes reservar en una fecha que ya pasó.";
    }
    if (!FRANJAS[datos.franja]) {
        return "Selecciona una franja válida.";
    }
    if (!Number.isInteger(datos.personas) || datos.personas < 1) {
        return "El número de personas debe ser al menos 1.";
    }
    if (datos.personas > aula.capacidad) {
        return "El aula " + aula.codigo + " solo tiene " + aula.capacidad + " puestos.";
    }
    if (estaOcupada(datos.aula, datos.fecha, datos.franja)) {
        return "El aula " + aula.codigo + " ya está reservada ese día en la franja de la " +
               datos.franja.replace("manana", "mañana") + ".";
    }
    return "";
}

// Maneja el envío del formulario.
function reservar(evento) {
    evento.preventDefault(); // Evita que la página se recargue.

    const datos = {
        aula: campoAula.value,
        fecha: campoFecha.value,
        franja: campoFranja.value,
        personas: Number(campoPersonas.value)
    };

    const error = validar(datos);
    if (error) {
        mostrarMensaje(error, "error");
        return;
    }

    const reservas = obtenerReservas();
    reservas.push({
        id: Date.now(),
        aula: datos.aula,
        fecha: datos.fecha,
        franja: datos.franja,
        personas: datos.personas
    });

    if (!guardarReservas(reservas)) {
        mostrarMensaje("No se pudo guardar la reserva. Inténtalo de nuevo.", "error");
        return;
    }

    mostrarMensaje(
        "Reserva confirmada: aula " + datos.aula + ", " + datos.fecha + ", " +
        FRANJAS[datos.franja] + ", " + datos.personas + " persona(s).",
        "exito"
    );

    formulario.reset();
    actualizarCapacidad();
}

// Configuración inicial al cargar la página.
campoFecha.min = fechaDeHoy();      // No deja elegir fechas pasadas en el calendario.
actualizarCapacidad();
campoAula.addEventListener("change", actualizarCapacidad);
formulario.addEventListener("submit", reservar);