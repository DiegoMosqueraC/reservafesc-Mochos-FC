const buscador = document.querySelector("#buscador");

buscador.addEventListener("input", () => {
  const texto = buscador.value.toLowerCase();
  const filtradas = aulas.filter((aula) =>
    aula.nombre.toLowerCase().includes(texto)
  );
  mostrar(filtradas);
});