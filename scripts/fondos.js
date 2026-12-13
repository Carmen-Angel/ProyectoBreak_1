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

// función para cambiar el fondo aleatoriamente
const cambiarFondo = () => {
    // obtención del índice aleatorio, .length nos permite reducir o añadir elementos en el array
    // adaptando la función automáticamente a la cantidad que contenga el array
    const indice = Math.floor(Math.random() * fondos.length);
    // se guarda la ruta de la imagen que toca según el índice
    const imagen = fondos[indice]
    // aplicación de la imagen al body, con plantillas literales
    document.body.style.backgroundImage = `url("${imagen}")`
}

// llamada para cargar la imagen
cambiarFondo()

// método para cambiar el fondo cada 15000 ms = 15 segundos
setInterval(cambiarFondo, 15000)