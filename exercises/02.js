/**
 * Nombre: ancho X alto
 * 8K 7680 X 4320
 * 4K 3840 X 2160
 * WQHD 2560 X 1440
 * FHD 1920 X 1080
 * HD 1280 X 720
 */

function nombreResolucion(ancho, alto) {
    if ((ancho >= 1280 && ancho < 1920)  && (alto >= 720 && alto <1080)) {
        return 'HD';
    }
    else {
        if ((ancho >= 1920 && ancho < 2560)  && (alto >= 1080 && alto <1440)) {
            return 'FHD';
        }
        else {
            if ((ancho >= 2560 && ancho < 3840)  && (alto >= 1440 && alto <2160)) {
                return 'WQHD';
            }
            else {
                 if ((ancho >= 3840 && ancho < 7680)  && (alto >= 2160 && alto <4320)) {
                    return '4K';
                } else {
                    return '8K';

                }

            }

        }
    }


}

let nombre = nombreResolucion(2566, 1680);
console.log(nombre);