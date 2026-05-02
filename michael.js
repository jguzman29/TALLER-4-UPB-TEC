let usuarios = [];
let usuarioActivo = null;

function flujoIngreso() {
  let nombre = prompt("BIENVENIDO\nIngrese su nombre para continuar:");
  let correo = prompt("Ingrese su correo:");

  if (nombre && correo) {
    usuarioActivo = { nombre, correo };
    usuarios.push(usuarioActivo);
    console.log("Bienvenido, " + nombre);


  } else {
    alert("!!Error: Debe ingresar sus datos para usar la biblioteca.!!");
  }
}