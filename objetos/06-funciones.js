//A las funciones se les consdiran en JavaScript objetos de primera clase,las funciones pueden ser asignadas a otras funciones, como argumento o retorndas

function Usuario(nombre) {
    this.nombre = nombre;
}

//Las funciones tieene propieades
console.log(Usuario.name); //Devuleve el nombre de la funcion
console.log(Usuario.length); //Cantidad de argumentos que recive la funcion

const U = Usuario;
let user = new U('Claudio');

console.log(user);

function of (Fn, arg){
    return new Fn(arg);

}

let usr = of(Usuario, 'Armando');
console.log(usr);

function returned () {
    return function () {
        console.log('Hola mundo');
    } 
        
}

let saludo = returned();
saludo();
/**
 * Las funciones son objetos de primera clase, tiene propiedades, se pueden asignar a otras variables y se les puede pasar como agurmentos a otras funciones
 * de igual manra ueden ser retornadas por otra funcion
 * 
 */