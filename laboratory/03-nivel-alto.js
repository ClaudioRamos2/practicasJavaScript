const solicitantes = [
    {
        nombre: "Anna",
        ingresosMensuales: 3000,
        deudas: 500,
        historialLimpio: true,
        aval: { tieneAval: false, ingresosAval: 0 }
    },
    {
        nombre: "Luis",
        ingresosMensuales: 1200,
        deudas: 200,
        historialLimpio: false,
        aval: { tieneAval: true, ingresosAval: 3000 }
    },
];



function evaluarCredito(cliente, montoSolicitado) {
    // Lógica de evaluación de crédito...
    const ingresosNetos = (cliente.ingresosMensuales - cliente.deudas) >= (0.30 * montoSolicitado);
    const historialValido = ingresosNetos && (cliente.historialLimpio === true);
    const rescateAval = !historialValido && (cliente.aval.tieneAval && cliente.aval.ingresosAval >= montoSolicitado && !(cliente.deudas > 1000));


    const tasa = historialValido ? "5%" : rescateAval ? "12%" : null;
    

    return !tasa ? "Crédito rechazado" : {cliente: cliente.nombre, aprobado:true, tasaIntereses:tasa, cuotaEstimada:(montoSolicitado / 12).toFixed(2)};

}

console.log(evaluarCredito(solicitantes[0], 25000));
