/**
 * Con el mismo array compras del ejercicio 06, crar una funcion para contar por estado que recorar
 * el arrya con for of y devuelva un objeto indicado 
 * cuantas compras estan compeltadas y cuentas pendientes
 */

let compras = [
    {cliente: 'Anna', monto: 120, completada: true},
    {cliente: 'Victor', monto: 50, completada: false},
    {cliente: 'María', monto: 80, completada: true},
    {cliente: 'Mario', monto: 200, completada: true},
    {cliente: 'Luis', monto: 90, completada: true},
];

function contarPorEstado(arr){
    let objeto = {
        completadas: 0,
        pendientes: 0
    };
    for (let compra of arr){
       if (compra.completada){
            objeto.completadas ++;
       }
       else{
        objeto.pendientes ++;
       }
    }

    return objeto;
}

console.log(contarPorEstado(compras));