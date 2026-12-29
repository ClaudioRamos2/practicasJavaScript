/**
 * eliminar duplicados
 * Crar una funcion que reciba una rray con valores repetidos, por ejemplo [1,2,2,3,4,4,5,1]
 * y devuleva un nuevo array sin elemenot repetidos, amnteniendo el orden origin: [1,2,3,4,5].
 */

let repetidos = [1,2,2,3,4,4,5,1];

function sinDuplicados(arr) {
    let noRepetidos = [];
    for (elemento of arr){
        if (!noRepetidos.includes(elemento)){
            noRepetidos.push(elemento);
        }
    }
    return noRepetidos;


}

console.log(sinDuplicados(repetidos));