let usuarios = [];
let usuarioActivo = null;

let libros = [
  { titulo: "Cien años de soledad", autor: "Michael S.", prestado: false },
  { titulo: "El resplandor", autor: "Carolina D.", prestado: false },
  { titulo: "Popolvuh", autor: "JuanDa", prestado: false },
  { titulo: "El Principito", autor: "Juan D.", prestado: false }
];

function flujoIngreso() {
  let nombre = prompt("BIENVENIDO\nIngrese su nombre para continuar:");
  let correo = prompt("Ingrese su correo:");

  if (nombre && correo) {
    usuarioActivo = { nombre, correo };
    usuarios.push(usuarioActivo);
    console.log("Bienvenido, " + nombre);
    
  
    menuPrincipal(); 
  } else {
    alert("!!Error: Debe ingresar sus datos para usar la biblioteca.!!");
  }
}

function listarDisponibles() {
  let disponibles = libros.filter(l => !l.prestado);
  if (disponibles.length > 0) {
    console.table(disponibles);
  } else {
    console.log("No hay libros disponibles en este momento.");
  }
}

function buscarPorAutor() {
  let autorBusqueda = prompt("¿Qué autor buscas?");
  let resultado = libros.filter(l => l.autor.toLowerCase().includes(autorBusqueda.toLowerCase()));
  if (resultado.length > 0) {
    console.table(resultado);
  } else {
    console.log("No se encontraron libros de ese autor.");
  }
}

function registrarLibro() { 
  let titulo = prompt("Título del nuevo libro:");
  let autor = prompt("Autor del nuevo libro:");
  if (titulo && autor) {
    libros.push({ titulo, autor, prestado: false });
    console.log("Libro '" + titulo + "' guardado con éxito.");
  }
}

function gestionarPrestamo() {
    let tit = prompt("Nombre del libro a pedir:");
    let lib = libros.find(l => l.titulo.toLowerCase() === tit.toLowerCase());
    
    if (lib && !lib.prestado) {
        lib.prestado = true;
        console.log("Has pedido: " + lib.titulo);
    } else if (lib && lib.prestado) {
        console.log("El libro ya está prestado.");
    } else {
        console.log("Libro no encontrado.");
    }
}

function gestionarDevolucion() {
    let tit = prompt("Nombre del libro a devolver:");
    let lib = libros.find(l => l.titulo.toLowerCase() === tit.toLowerCase());
    
    if (lib) {
        lib.prestado = false;
        console.log("Devolución exitosa de: " + lib.titulo);
    } else {
        console.log("No se encontró el registro de ese libro.");
    }
}

function menuPrincipal() {
  let op;
  do {
    op = prompt(
      "SISTEMA DE BIBLIOTECA - USUARIO: " + usuarioActivo.nombre.toUpperCase() + "\n" +
      "1. Ver Libros Disponibles\n" +
      "2. Buscar por Autor\n" +
      "3. Pedir un Libro\n" +
      "4. Devolver un Libro\n" +
      "5. Registrar Nuevo Libro\n" +
      "6. Cerrar Sesión"
    );

    switch (op) {
      case "1": 
        listarDisponibles(); 
        break;
      case "2": 
        buscarPorAutor(); 
        break;
      case "3": 
        gestionarPrestamo(); 
        break;
      case "4": 
        gestionarDevolucion(); 
        break;
      case "5": 
        registrarLibro(); 
        break;
      case "6":
        console.log("Sesión finalizada. ¡Vuelve pronto!");
        break;
      default:
        alert("Opción no válida. Intenta de nuevo.");
    }
  } while (op !== "6");
}

flujoIngreso();