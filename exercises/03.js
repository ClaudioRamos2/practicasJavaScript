function getbyIdx (arr, idx) {
    if (idx >= 0) {
        for (arreglo of arr)
        {
            if (arreglo == idx) {
                return arreglo;
            }
        }
    }
}

let resultado =  getbyIdx( [1,2],1);
console.log(resultado);