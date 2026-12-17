//POO encapsular datos y comportamientos relacionados entre si en una variable , en este caso un objeto
let user = {
    email: 'claudio@gmail.com',
    name: 'Claudio',
    direccion: {
        calle: 'Sapotes',
        numero: 15,
    },
    activo:true,
    recuperarClave: function () {
        console.log('Recuperando Clave');

    }, //Funcion anonima
};

