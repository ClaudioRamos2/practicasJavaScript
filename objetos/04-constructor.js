function Usuario() { //UpperCamelCase o PascalCase, propotipo
    this.id = 1;
    this.recuperarClave = function () { //metodos: Funcion asiganada como propiedad dentro de un objeto
        console.log('Recuperando clave...')
    }
}

let usuario = new Usuario(); //objeto creado
console.log(usuario);