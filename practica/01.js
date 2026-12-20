/**
 * Crear una funcinon aplicarDescuento(precio, porcetantajeDescuento) que devuelva el precio final
 * si descuento es mayor a 50% no aplicar y devuelve el precio original
 */

function aplicarDescuento(precio,porcentajeDescuento) {
    descuento = precio * porcentajeDescuento;
    validarDescuento = ( descuento > (precio * 0.50) ? 0: descuento);
    return precio - validarDescuento;

}

console.log('El precio final es de: ',aplicarDescuento(100,0.3));