/**
 * Buscar y validar con .fin (sistema de biblioteca)
 * tenemos una lista de libros y con una funcion prestarLibro(arr, isbn)
 * Use .find() para buscar el libro por su isbn.
 * Si no existe, devuelva 'Libro no encontrado'.
 * Si existe pero disponible es false, devuelve 'Libro no disponible'.
 * Si esta disponible, cambia disponible a false y devuelva el libro actualizado.
 */

let libros = [
    {isbn : 'A1', titulo: 'El principito', disponible: true},
    {isbn : 'B2', titulo: '1984', disponible: false },
    {isbn : 'C3', titulo: 'Dune', disponible: true},
];

function  prestarLibros(arr, isbn) {
    const encontrado = arr.find(elemento => elemento.isbn == isbn);
    if (!encontrado) {
        return 'Libro no encontrado';
    }

    if (encontrado.disponible == false){
        return 'Libro no disponible';
    }

    encontrado.disponible = false;
    return encontrado;
   
}
console.log(prestarLibros(libros, 'A1'));
// Resultado: { isbn: 'A1', titulo: 'El principito', disponible: false }

console.log(prestarLibros(libros, 'A1'));
// Resultado: 'Libro no disponible' (porque ya se prestó arriba)

console.log(prestarLibros(libros, 'B2'));
// Resultado: 'Libro no disponible'

console.log(prestarLibros(libros, 'Z9'));
// Resultado: 'Libro no encontrado'