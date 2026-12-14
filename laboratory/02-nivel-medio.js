const usuario = { nombre: "Carlos", edad: 30, esMiembro: true, saldo:150};
const producto = { nombre: "Camiseta", precio: 50, stock: 10};



function procesarCompra(usuario, producto) {
    const datosValidos = Boolean(usuario.nombre && producto.stock > 0);

    const descuento = Boolean(usuario.esMiembro && usuario.edad >=18) ? producto.precio * 0.20 : 0;
    const precioFinal = producto.precio - descuento;

    return !datosValidos ? "Datos invalidos o sin stock" : usuario.saldo >= precioFinal ? `Compra exitosa. Saldo restante : $${usuario.saldo - precioFinal}` : "Saldo insuficiente para realizar la compra"; 
}

console.log (procesarCompra(usuario, producto));