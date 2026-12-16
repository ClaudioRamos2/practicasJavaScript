const configUsuario = {
    apodo: "",
    tema: null,
    notificaciones: false,
    nivelAcceso: 2
};

function obtenerPerfil(config) {
    const nombreMostrado = config.apodo || "Anónimo";
    const temaActivo = config.tema || "oscuro";
    const puedeEditar = config.nivelAcceso >= 2 && config.notificaciones;

    return {
        nombreMostrado:nombreMostrado,
        temaActivo:temaActivo,
        puedeEditar: puedeEditar
    };

};

console.log(obtenerPerfil(configUsuario));

