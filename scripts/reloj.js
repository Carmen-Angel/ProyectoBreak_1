// Referencias al HTML
const reloj = document.getElementById("reloj")
const fecha = document.getElementById("fecha")
const frase = document.getElementById("texto")

// función para obtener la frase según rango horario
function obtenerFrase(hora, minutos){
    // Conversión de horas para compararlas con más fácilidad de 14:30 pasa a 1430
    const horaHHMM = hora * 100 + minutos

    const buenasNoches = "Buenas noches, es hora de pensar en parar y descansar"

    // Se inicia en 0 para que salga la frase de buenas noches
    // la condición se evalúa de arriba abajo y se queda con la primera condición que se cumpla cubrienco todo el día
    if (horaHHMM === 0) {
        return buenasNoches
    } else if (horaHHMM <= 700) {
        return "Es hora de descansar. Apaga y sigue mañana"
    } else if (horaHHMM <= 1200) {
        return "Buenos días, desayuna fuerte y a darle al código"
    } else if (horaHHMM <= 1400) {
        return "Echa un rato más, pero no olvides comer"
    } else if (horaHHMM <= 1600) {
        return "Espero que hayas comido"
    } else if (horaHHMM <= 1800) {
        return "Buenas tardes, el último empujón"
    } else if (horaHHMM <= 2200){
        return "Esto ya son horas extras, ... piensa en parar pronto"
    } else {
        return buenasNoches
    }
}

//función para dar formatos a los digitos del reloj
// padStart convierte el número a texto y añade un "0" si tiene menos de 2 caracteres
function formatoNumero(numero) {
    return String(numero).padStart(2, "0")
}

//función principal para actualizar reloj y fecha
function actualizarReloj() {
    const ahora = new Date()

    //Obtener hora, minutos, segundos
    const horas = ahora.getHours()
    const minutos = ahora.getMinutes()
    const segundos = ahora.getSeconds()

    //Mostrar hora en pantalla con el formato de la función
    reloj.textContent = `${formatoNumero(horas)}:${formatoNumero(minutos)}:${formatoNumero(segundos)}`

    //Obtener y formatear fecha (DD/MM/AAAA)
    const dia = ahora.getDate()
    // getMonth empieza en 0, sumarle 1 actualiza el índice al mes correspondiente
    const mes = ahora.getMonth() + 1
    const anio = ahora.getFullYear()

    //Mostrar fecha en pantalla
    fecha.textContent = `${formatoNumero(dia)}/${formatoNumero(mes)}/${anio}`

    //Mostrar texto en pantalla
    frase.textContent = obtenerFrase(horas, minutos)
}

//Ejecutar la función al cargar y programar la actualización continua
actualizarReloj()
// setInterval espera 1 segundo (1000 ms) antes de ejecutar la función por primera vez
setInterval(actualizarReloj, 1000)

