/**
 * Transformar con .map() (nombres en mayusculas) de una lista de usurios
 * crando una funcion obtenerNombresMayusculas(arr) que use .map() para devolver un nuevo
 * array con todos los nombres en mayuscula
 */

let usuarios = [
    {id: 1, nombre: 'nicolas', edad: 25},
    {id: 2, nombre: 'felipe', edad: 15},
    {id: 1, nombre: 'Sophia', edad: 38},
];

function obtenerNombresMayusculas(arr) {
    return arr.map(elemento => elemento.nombre.toUpperCase());
}

console.log(obtenerNombresMayusculas(usuarios));