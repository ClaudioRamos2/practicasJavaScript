/**
 * Actualizar stok de inventario
 * tenemos un invetario en una tienda, crea una funcion venderProducto(arr, id, cantidadVendida) que
 * sea capasa de buscar por id, si no existe devuelve 'producto no encontrado', si existe pero cantidadVendida es mayor al stock disponible, devuelve 'Stock insuficiente'.
 * si hay stock suficiente , reste la cantidad al stock de ese objeto y devuelva el objeto actualizado
 */

let inventario = [
    {id:1, nombre: 'Café', stock: 10},
    {id:2, nombre: 'Azucar', stock: 5}
];

function venderProducto(arr, id, cantidadVendidad) {
   for (elemento of arr) {
        if (id === elemento.id) {
            if (cantidadVendidad > elemento.stock) {
                return 'Stock insuficiente';
            }
            else {
                elemento.stock -= cantidadVendidad;
                return elemento;
            }}   
   }
   return 'Producto no encontrado'; 

}

console.log(venderProducto(inventario,1,9));