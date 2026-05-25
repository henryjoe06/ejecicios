const input = document.querySelector("#entrada");
const btn = document.querySelector("#btn");

function mostraValor() {
  console.log(input.value);
}

btn.addEventListener("click", mostraValor);