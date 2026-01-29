
function showAlien(name, power) {
  document.getElementById("alienName").innerText = name;
  document.getElementById("alienPower").innerText = power;
}

function clearInfo() {
  document.getElementById("alienName").innerText = "Select an Alien";
  document.getElementById("alienPower").innerText = "Alien power wll appear here.";
}
