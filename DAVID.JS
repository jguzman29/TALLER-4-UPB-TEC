function gestionarPrestamo() {
    let tit = prompt("Nombre del libro a pedir:");
    let lib = libros.find(l => l.titulo.toLowerCase() === tit.toLowerCase());
    if (lib && !lib.prestado) {
        lib.prestado = true;
        console.log(" Has pedido: " + lib.titulo);
    } else {
        console.log(" No disponible.");
    }
}

function gestionarDevolucion() {
    let tit = prompt("Nombre del libro a devolver:");
    let lib = libros.find(l => l.titulo.toLowerCase() === tit.toLowerCase());
    if (lib) {
        lib.prestado = false;
        console.log("Devolución exitosa.");
    }
}
