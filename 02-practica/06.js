/**
 * Tengo un historial de compras de clientes
 * crear una funcion totalCompletadas(arr) que 
 * filtre solo las ocmpras con completada === true (usando filte)
 * sume el monto toal de esas compras 
 */

let compras = [
    {cliente: 'Anna', monto: 120, completada: true},
    {cliente: 'Victor', monto: 50, completada: false},
    {cliente: 'María', monto: 80, completada: true},
    {cliente: 'Mario', monto: 200, completada: true},
    {cliente: 'Luis', monto: 90, completada: true},
];

function totalCompletadas(arr) {
    return arr.filter(compra => compra.completada === true).reduce((total, compra) =>  total + compra.monto,0);
}

console.log(totalCompletadas(compras));