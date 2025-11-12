const botonFondo = document.getElementById("botonFondo");
const botonTexto = document.getElementById("botonTexto");
const mensaje = document.getElementById("mensaje");

const coloresFondo = ["#f8c291", "#82ccdd", "#b8e994", "#f6b93b", "#786fa6"];
const coloresTexto = ["#1e3799", "#006266", "#b71540", "#3c6382", "#0a3d62"];

botonFondo.addEventListener("click", () => {const colorAleatorio = coloresFondo[Math.floor(Math.random() * coloresFondo.length)];
  document.body.style.backgroundColor = colorAleatorio;});
botonTexto.addEventListener("click", () => { const colorAleatorio = coloresTexto[Math.floor(Math.random() * coloresTexto.length)];
  mensaje.style.color = colorAleatorio;});
