document.addEventListener('DOMContentLoaded', function() {
    const pantalla = document.querySelector('.pantalla');
    const botones = document.querySelectorAll('button');

    let valorActual = '0';
    let valorAnterior = '';
    let operacion = null;

    botones.forEach(boton => {
        boton.addEventListener('click', function() {
            const valorBoton = this.innerText;

            if (!isNaN(valorBoton) || valorBoton === '.') {
                manejarNumero(valorBoton);
            } else {
                manejarOperador(valorBoton);
            }
            actualizarPantalla();
        });
    });

    function manejarNumero(num) {
        if (valorActual === '0' && num !== '.') {
            valorActual = num;
        } else {
            // Evita múltiples puntos decimales
            if (num === '.' && valorActual.includes('.')) return;
            valorActual += num;
        }
    }

    function manejarOperador(op) {
        switch (op) {
            case 'C':
                limpiar();
                break;
            case '=':
                calcular();
                break;
            default:
                if (valorAnterior !== '') {
                    calcular();
                }
                operacion = op;
                valorAnterior = valorActual;
                valorActual = '0';
                break;
        }
    }

    function calcular() {
        let resultado;
        const anterior = parseFloat(valorAnterior);
        const actual = parseFloat(valorActual);

        if (isNaN(anterior) || isNaN(actual)) return;
        
        // Validación de división por cero
        if (operacion === '÷' && actual === 0) {
            alert("Error: No se puede dividir por cero.");
            limpiar();
            return;
        }

        switch (operacion) {
            case '+':
                resultado = anterior + actual;
                break;
            case '-':
                resultado = anterior - actual;
                break;
            case 'x':
                resultado = anterior * actual;
                break;
            case '÷':
                resultado = anterior / actual;
                break;
            default:
                return;
        }
        
        valorActual = resultado.toString();
        operacion = null;
        valorAnterior = '';
    }

    function limpiar() {
        valorActual = '0';
        valorAnterior = '';
        operacion = null;
    }

    function actualizarPantalla() {
        pantalla.innerText = valorActual;
    }
});