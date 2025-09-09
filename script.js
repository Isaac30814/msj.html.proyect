const btnMostrar = document.getElementById("mostrarCarta");
const btnCerrar = document.getElementById("cerrarCarta");
const sobre = document.getElementById("sobre");

btnMostrar.addEventListener("click", () => {
  sobre.style.display = "block";
  btnMostrar.style.display = "none"; // Oculta el botón al abrir
  setTimeout(() => {
    sobre.classList.add("abierto");
  }, 100);
});

btnCerrar.addEventListener("click", () => {
  sobre.classList.remove("abierto");
  setTimeout(() => {
    sobre.style.display = "none";
    btnMostrar.style.display = "inline-block"; // Vuelve a mostrar el botón
  }, 800);
});
