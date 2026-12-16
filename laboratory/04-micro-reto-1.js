function calcularCambio (totalAPagar, billeteEntregado) {
    const cambio = billeteEntregado - totalAPagar;
    const billetes10 = Math.floor(cambio /10);
    const monedas =cambio%10;
    return `cambio: $${cambio} -> ${billetes10} billetes de 10 y $${monedas} sueltos.`;
};

console.log(calcularCambio(27,50));
