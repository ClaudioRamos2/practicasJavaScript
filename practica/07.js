/**
 * Carrito de compras con descuento
 * array de objetos que representa un carrito
*/

let carrito = [
    {producto: 'camisa', precio: 25, cantidad: 2 },
    {producto: 'Pantalón',precio: 50, cantidad: 1},
    {producto: 'Medias', precio: 5, cantidad: 4}
];

function calcularTotalCarrito(arr) {
    let subtotal = 0;
    let descuento = 0;
    let total = 0;
    for (let product of arr) {
        subtotal += product.precio * product.cantidad;
        descuento = (subtotal > 100) ? subtotal*0.10 : 0;
            
    }
    return subtotal - descuento;
    
}

console.log(calcularTotalCarrito(carrito));
