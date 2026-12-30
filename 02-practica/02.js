/**
 * Encadenar .filter() + map() mayores de edad
 * con el mismo array del ejercicio 01 crar una funcion que devuelva
 * unicamente los nombres de los usuarios con edad>= 18, usando .filter() y luego .map().
 */

let usuarios = [
    {id: 1, nombre: 'nicolas', edad: 25},
    {id: 2, nombre: 'felipe', edad: 15},
    {id: 1, nombre: 'Sophia', edad: 38},
];


function nombresMayoresEdad(arr) {
    return arr.filter(elemento => elemento.edad >= 18).map(elemento => elemento.nombre.toUpperCase()); 
}

console.log(nombresMayoresEdad(usuarios));
