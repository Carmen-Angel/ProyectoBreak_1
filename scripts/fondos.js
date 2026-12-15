// Array: lista de rutas de las imagenes de fondos
const fondos = [
    "./imagenes/fondo1.jpg",
    "./imagenes/fondo2.jpg",
    "./imagenes/fondo3.jpg",
    "./imagenes/fondo4.jpg",
    "./imagenes/fondo5.jpg",
    "./imagenes/fondo6.jpg",
    "./imagenes/fondo7.jpg",
    "./imagenes/fondo8.jpg",
    "./imagenes/fondo9.jpg",
    "./imagenes/fondo10.jpg",
]

let ultimaFoto = ""

//copia del array que iremos vaciando con .splice()
let pendientes = fondos.slice()

const cambiarFondo = () => {
    //recarga de imagenes, si ya han salido todas
    if (pendientes.length === 0) {
        pendientes = fondos.slice()
    }

    let indice 
    do {
        //elección del índice aleatorio
        indice = Math.floor(Math.random() * pendientes.length);
    } while (pendientes.length > 1 && pendientes[indice] === ultimaFoto)

    //eliminación de elementos según su disposicón y devuelve un array con el elemento eliminado
    const [imagenElegida] = pendientes.splice(indice, 1)



    ultimaFoto = imagenElegida

    //Aplicación de la imagen al fondo del body, con templeta literals
    document.body.style.backgroundImage = `url("${imagenElegida}")`
}

//mostrar fondo al cargar la imagen
cambiarFondo()

//cambiar el fondo cada 10000 ms (10 segundos)
setInterval(cambiarFondo, 10000)