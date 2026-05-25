const div = document.querySelector("#contenido");
let comptador = 0;

function incrementa() {
  comptador = comptador + 1;
  div.innerHTML = "Has clicat " + comptador + " vegades";
}

div.addEventListener("click", incrementa);