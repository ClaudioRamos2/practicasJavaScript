function crearUsuario(name,email) { //camelCase
    return {
        id: 1,
        email,
        name,
        activo: true,
        recuperarClave: function () {
            console.log('Recuperando Clave');
        },
    };
}

let user1 = crearUsuario('Claudio','claudio@gmail.com');
let user2 = crearUsuario('Armando','armando@gmail.com');

console.log(user1,user2)