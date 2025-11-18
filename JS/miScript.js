
const STORAGE_KEY = 'alcancia_movimientos';

// Función para obtener los movimientos desde LocalStorage
function obtenerMovimientos() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

// Función para guardar los movimientos en el LocalStorage
function guardarMovimientos(movimientos) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(movimientos));
}

//-- Función principal para registrar un ahorro o un retiro --
function registrarMovimiento(cantidad, tipo) {
    // Validacion para la cantidad
    cantidad = parseFloat(cantidad);
    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Por favor, ingresa una cantidad válida.");
        return;
    }

    const movimientos = obtenerMovimientos();

    // --- Crear el nuevo movimiento ---
    const nuevoMovimiento = {
        id: Date.now(), 
        cantidad: cantidad,
        tipo: tipo, // ahorro o retiro
        fecha: new Date().toLocaleString()
    };
    movimientos.push(nuevoMovimiento);

    // Guardar en LocalStorage
    guardarMovimientos(movimientos);
    actualizarInterfaz();
}

// --- Función para manejar el retiro de dinero ---
function retirarDinero() {
    const input = document.getElementById('cantidadRetiro');
    const cantidad = parseFloat(input.value);

    // Obtener el saldo que se tiene para poder realizar nuestra validacion :D
    const movimientos = obtenerMovimientos();
    const saldoActual = movimientos.reduce((total, mov) => {
        return mov.tipo === 'ahorro' ? total + mov.cantidad : total - mov.cantidad;
    }, 0);

    //Validación de saldo negativo para que no puedas retirar mas de lo que tienes ahorrado
    if (cantidad > saldoActual) {
        alert(`Error: El saldo actual es de $${saldoActual.toFixed(2)}. No puedes retirar $${cantidad.toFixed(2)}.`);
        return;
    }

    // Si la validación es exitosa, se registra el retiro
    registrarMovimiento(cantidad, 'retiro');
    input.value = ''; 
}

// Función para actualizar el saldo total y el historial
function actualizarInterfaz() {
    const movimientos = obtenerMovimientos();
    let saldoTotal = 0;
    const historialUL = document.getElementById('historial');
    historialUL.innerHTML = ''; // Limpiar historial que ya se tenía

    // Recorrer movimientos, calcular saldo y hacer el historial aqui
    movimientos.forEach(mov => {
        const li = document.createElement('li');
        let texto;

        if (mov.tipo === 'ahorro') {
            saldoTotal += mov.cantidad;
            texto = `+ Ahorro: $${mov.cantidad.toFixed(2)} - ${mov.fecha}`;
            li.className = 'movimiento ahorro';
        } else {
            saldoTotal -= mov.cantidad;
            texto = `- Retiro: $${mov.cantidad.toFixed(2)} - ${mov.fecha}`;
            li.className = 'movimiento retiro';
        }

        li.textContent = texto;
        historialUL.prepend(li);
    });

    // -- Mostrar el saldo total --
    document.getElementById('saldo').textContent = saldoTotal.toFixed(2);
}

document.addEventListener('DOMContentLoaded', actualizarInterfaz);