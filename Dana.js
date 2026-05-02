let libros = [
  { titulo: "Cien años de soledad", autor: "Michael S.", prestado: false },
  { titulo: "El resplandor", autor: "Carolina D.", prestado: false },
  { titulo: "Popolvuh", autor: "JuanDa", prestado: false },
  { titulo: "El Principito", autor: "Juan D.", prestado: false }
];

function registrarLibro() { 

  let titulo = prompt("Título:");
  let autor = prompt("Autor:");
  libros.push({ titulo, autor, prestado: false });
  console.log("Libro guardado.");
}

function listarDisponibles() {
  let disponibles = libros.filter(l => !l.prestado);
  console.log("DISPONIBLES:", disponibles);
}

function buscarPorAutor() {
  let autorBusqueda = prompt("¿Qué autor buscas?");
  let resultado = libros.filter(l => l.autor.toLowerCase() === autorBusqueda.toLowerCase());
  console.log("Resultados:", resultado);
}