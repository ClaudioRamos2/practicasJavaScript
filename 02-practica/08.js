/**
 * Transformar precios con .map()
 * con una lista de productos crar una funcion para devolver 
 * un nuevo array de string con el formato 'monitor: $230'
 */

let productos = [
    {nombre: 'Monitor', precio: 200},
    {nombre: 'Teclado', precio: 50},
    {nombre: 'Mouse', precio: 25},
];

function etiquetasConImpuesto(arr, impuesto) {
    return arr.map(producto => {
        const precioFinal = (producto.precio  + (producto.precio * impuesto)).toFixed(2);
        return `${producto.nombre}: $${precioFinal}`; 
    });

}

console.log(etiquetasConImpuesto(productos,0.15));