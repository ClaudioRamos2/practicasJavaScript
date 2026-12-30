/**
 * Buacar por propiedad dado el mismo array de usuarios
 */

let usuarios = [
    {id:1, name: 'Nicolas'},
    {id:2, name: 'Felipe'},
    {id: 3, name: 'Chanchito'}
];

function buscarPorID (arr, id) {
    for ( let elemento of arr){
        if (elemento.id === id){
            return elemento;
        }
    }    
    return null;
    
}

console.log(buscarPorID(usuarios,2));