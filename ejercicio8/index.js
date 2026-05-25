const input = document.querySelector("#entrada");
const btn = document.querySelector("#btn");
const resultado = document.querySelector("#resultado");

function copiaInput() {
  if (input.value === "") {
    resultado.innerHTML = "No has escrit res";
  } else {
    resultado.innerHTML = input.value;
  }
}

btn.addEventListener("click", copiaInput);