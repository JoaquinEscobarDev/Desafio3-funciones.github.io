// Función que recibe el elemento y un color opcional (verde por defecto)
function pintar(elemento, color = "green") {
  elemento.style.backgroundColor = color;
}

// Obtener el elemento y asignar el evento
const ele = document.getElementById("ele1");

// Al hacer click se pasa el elemento y el color amarillo como argumento
ele.addEventListener("click", function() {
  pintar(ele, "yellow");
});
