const longitud = document.querySelector('#longitud')
const btnGenerar = document.querySelector('#btn-generar')
const resultado = document.querySelector('#resultado')

const mayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const minusculas = "abcdefghijklmnopqrstuvwxyz"
const numeros = "0123456789"
const simbolos = "!@#$%^&*()-_=+"

const caracteresUnidos = mayusculas + minusculas + numeros + simbolos

const elegirCaracter = (cadena) => {
    const posicion = Math.floor(Math.random() * cadena.length)
    return cadena[posicion]
}

btnGenerar.addEventListener("click", () => {
    const longitudClave = Number(longitud.value)

    if (longitudClave < 12 || longitudClave > 50) {
        resultado.textContent = "Introduce un número entero entre 12 y 50"
    } else {
        let contrasena = elegirCaracter(mayusculas) + elegirCaracter(minusculas) + elegirCaracter(numeros) + elegirCaracter(simbolos)
        let caracteresRestantes = longitudClave - contrasena.length

        for (let i = 0;  i < caracteresRestantes; i++) {
            contrasena += elegirCaracter(caracteresUnidos)
        }

        resultado.textContent = contrasena
        
        console.log(contrasena.length)
    }
})

