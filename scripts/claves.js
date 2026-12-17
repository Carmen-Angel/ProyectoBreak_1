const longitud = document.querySelector('#longitud')
const btnGenerar = document.querySelector('#btn-generar')
const resultado = document.querySelector('#resultado')


//Separando por grupos podemos tener al menos un carácter de cada tipo.
const mayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const minusculas = "abcdefghijklmnopqrstuvwxyz"
const numeros = "0123456789"
const simbolos = "!@#$%^&*()-_=+"

// Al unirlos se crea un diccionario completo para rellenar el resto de la contraseña
const caracteresUnidos = mayusculas + minusculas + numeros + simbolos

// Selección aleatoria de un carácter
// Math.random() devuelve un decimal entre 0(incluido) y 1(excluido)
// Multiplicar por cadena.length escala ese rango por el tamaño del texto
// Math.floor redondea hacia abajo a un índice entero válido, evitando desbordamientos y permitiendo acceder a la posición del array
const elegirCaracter = (cadena) => {
    const posicion = Math.floor(Math.random() * cadena.length)
    return cadena[posicion]
}

// Validación de la entrada al hacer pulsar el botón
// Number convierte el string introducido en el campo
btnGenerar.addEventListener("click", () => {
    const longitudClave = Number(longitud.value)

    // Condicional para limitar la longitud y con Number.isInteger la entrada de decimales o valores no numéricos
    if (longitudClave < 12 || longitudClave > 50 || !Number.isInteger(longitudClave)) {
        resultado.textContent = "Introduce un número entero entre 12 y 50"
    } else {
        // Construcción y mezcla de la contraseña
        // split("") convierte cada uno de los elementos elegidos en un array editable
        let inicioClave = (elegirCaracter(mayusculas) + elegirCaracter(minusculas) + elegirCaracter(numeros) + elegirCaracter(simbolos)).split("")

        // Se calcula cuánto falta y se añaden los caracteres aleatorios que faltan hasta la longitud introducida en el campo
        let caracteresRestantes = longitudClave - inicioClave.length       
        for (let i = 0;  i < caracteresRestantes; i++) {
            inicioClave.push(elegirCaracter(caracteresUnidos))
        }

        // Se vuelven a mezclar los caracteres para evitar la misma posición al inicio
        // splice extrae un elemento desde la posición indicada y lo devuelve dentro del array 
        // const [letra] es lo que se conoce como desestructuración, sirve para sacar ese elemento del array y guardarlo en una variable
        // se pasa con push a contrasena
        // el bucle se repite hasta que el array queda vacío
        const contrasena = []

        while (inicioClave.length > 0) {
            const indice = Math.floor(Math.random() * inicioClave.length)
            const [letra] = inicioClave.splice(indice, 1)
            contrasena.push(letra)
        }

        // join une el array de caracteres en una sola cadena de texto y la muestra en pantalla
        resultado.textContent = contrasena.join("")
    }
})



