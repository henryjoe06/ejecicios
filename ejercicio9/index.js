const div = document.querySelector("#contenido");

function alterna() {
  div.classList.toggle("destacado");
}

div.addEventListener("click", alterna);

function alterna() {
  if (div.classList.contains("destacado")) {
    div.classList.remove("destacado");
  } else {
    div.classList.add("destacado");
  }
}