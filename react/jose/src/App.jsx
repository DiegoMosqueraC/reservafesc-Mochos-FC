import { useState } from "react";

// Datos de prueba: los mismos casos del Lab 4
const aulas = [
  { nombre: "A103", capacidad: 30, libre: true },
  { nombre: "B201", capacidad: 20, libre: true },
  { nombre: "C305", capacidad: 45, libre: false },
];

// Componente que muestra un aula
function TarjetaAula({ aula }) {
  return (
    <li className="tarjeta">
      <strong>{aula.nombre}</strong>
      <span>{aula.capacidad} puestos</span>
      <span className={aula.libre ? "libre" : "ocupada"}>
        {aula.libre ? "Libre" : "Ocupada"}
      </span>
    </li>
  );
}

export default function App() {
  const [nombreAula, setNombreAula] = useState("A103");
  const [personas, setPersonas] = useState("");
  const [mensaje, setMensaje] = useState("");

  function reservar(evento) {
    evento.preventDefault();

    const aula = aulas.find((a) => a.nombre === nombreAula);
    const cantidad = Number(personas);

    if (!aula.libre) {
      setMensaje("Aula ocupada");
    } else if (cantidad > aula.capacidad) {
      setMensaje("Sin cupo");
    } else {
      setMensaje("Reserva enviada");
    }
  }

  return (
    <main>
      <h1>ReservaFESC · Práctica React</h1>

      <h2>Aulas</h2>
      <ul className="lista">
        {aulas.map((aula) => (
          <TarjetaAula key={aula.nombre} aula={aula} />
        ))}
      </ul>

      <h2>Reservar</h2>
      <form className="formulario" onSubmit={reservar}>
        <label htmlFor="aula">Aula:</label>
        <select
          id="aula"
          value={nombreAula}
          onChange={(e) => setNombreAula(e.target.value)}
        >
          {aulas.map((aula) => (
            <option key={aula.nombre} value={aula.nombre}>
              {aula.nombre} ({aula.capacidad} puestos)
            </option>
          ))}
        </select>

        <label htmlFor="personas">Personas:</label>
        <input
          id="personas"
          type="number"
          min="1"
          required
          value={personas}
          onChange={(e) => setPersonas(e.target.value)}
        />

        <button type="submit">Reservar</button>
        <p role="status">{mensaje}</p>
      </form>
    </main>
  );
}
