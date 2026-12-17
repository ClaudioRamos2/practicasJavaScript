let array = [2,5,7,15,-5,-100, 55];

function getMenorMayor(arr){
    let menor = arr[0];
    let mayor = arr[0];
    for (arreglo of arr){
       menor = menor < arreglo ? menor : arreglo;
       mayor = mayor > arreglo ? mayor : arreglo; 
    }
    return [menor,mayor];
}

let numeros = getMenorMayor(array);
console.log(numeros);