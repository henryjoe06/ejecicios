const input = document.querySelector("#entrada");
const btn = document.querySelector("#btn");
const titulo = document.querySelector("#titulo");
const resultado = document.querySelector("#resultado");

titulo.innerHTML = "Salutació";

function saluda() {
  const nom = input.value.trim();
  if (nom === "") {
    resultado.innerHTML = "Si us plau, escriu el teu nom.";
  } else {
    resultado.innerHTML = "Hola, " + nom + "! Benvingut/da.";
  }
}

btn.addEventListener("click", saluda);
