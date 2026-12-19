const buscador = document.querySelector("#buscador");
const capacidadMin = document.querySelector("#capacidad-min");
const mensajeLista = document.querySelector("#mensaje-lista");

function aplicarFiltros() {
  const texto = buscador.value.toLowerCase();
  const minimo = Number(capacidadMin.value) || 0;

  const filtradas = aulas.filter((aula) =>
    aula.nombre.toLowerCase().includes(texto) && aula.capacidad >= minimo
  );

  mostrar(filtradas);
  mensajeLista.textContent = filtradas.length === 0 ? "Sin resultados" : "";
}

buscador.addEventListener("input", aplicarFiltros);
capacidadMin.addEventListener("input", aplicarFiltros);