const user = {id:1};

user.name = 'Claudio';
user.guardar = function () {
    console.log('Guardando',user.name);
}

user.guardar();


delete user.name;
delete user.guardar;

console.log(user);

//Cuando definimos una variable cosnt, no podemos cambiarle a esta variable, pero si es un objetos si le podemos cambiarle las propiedades de este mismo objeto, pero no podemos hacer que no sea otro que un objeto.

//const user1 = Object.freeze({id:1}); //No permite agregar ni cambiarle sus propiedades
const user1 = Object.seal({id:1}); //Permite mantener las propiedades fijas pero si deja cambiar su valores.
user1.name = 'Claudio';
user1.id = 2;
console.log(user1);