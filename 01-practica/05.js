/**
 * Arry de pares a solo nombres, funcion que devuelva un nuevo array
 * unicamente con los nombres (strings) de los productos cuyo precio sea mayor o igual a precioMinimo
 */

let productos = [
    {nombre: 'Laptop', precio: 800},
    {nombre: 'Mouse', precio: 25},
    {nombre: 'Teclado', precio: 50},
];

function productosCaros(arr, precioMinimo) {
    let nombres = [];
    for (let elemento of arr) {
        if (elemento.precio >= precioMinimo) {
           nombres.push(elemento.nombre);
        }
    }
    return nombres;
}

console.log (productosCaros(productos,40));