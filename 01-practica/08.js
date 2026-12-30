/**
 * agrupar por categorias
 * teneemos una lista de tranaciocnes
 * crar una funcio que devuelva un objeto con ola suma gastada en cada categoria
 */

let gastos = [
    { concepto: 'Supermercado', categoria: 'Comida', monto: 45 },
    { concepto: 'Bus', categoria: 'Transporte', monto: 10 },
    { concepto: 'Restaurante', categoria: 'Comida', monto: 30 },
    { concepto: 'Taxi', categoria: 'Transporte', monto: 15 },
];

function totalPagarCategoria(arr) {
    let resumen = {};
    for (elemento of arr) {
        if(elemento.categoria in resumen){
            resumen[elemento.categoria] += elemento.monto;
        }
        else{
            resumen[elemento.categoria] = elemento.monto;
        }
    }
    return resumen;

}

console.log(totalPagarCategoria(gastos));