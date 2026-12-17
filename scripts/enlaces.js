// Conectar con el HTML y recuperar lo guardado
const inputtitulo = document.getElementById("titulo");
const inputurl = document.getElementById("url");
const boton = document.getElementById("btn-incluir");

// localStorage.getItem revisa si existen enlaces guardados anteriormente en el navegador
// JSON.parse convierte el texto guardado en un array y si no había nada guardado empieza con una lista vacía
let listaEnlaces = JSON.parse(localStorage.getItem("enlaces")) || []

    // forEach recorre cada enlace guardado y llama a la función crearListado para dibujarlo en pantalla
    listaEnlaces.forEach(datos => {
        crearListado(datos.titulo, datos.url)
    })

// Al pulsar el botón trim() limpia los espacios introducidos en el campo    
boton.addEventListener("click", () => {
    const titulo = inputtitulo.value.trim()
    let url = inputurl.value.trim()

    // Condicional para comprobar si hay campos vacíos y que no se guarden enlaces incompletos
    if (!titulo || !url) {
        alert("Completa el título y la URL")
        return
    }

    // Se pasa a minúsculas para comprobar la ruta y añadir el https:// si falta
    const urlMinusculas = url.toLowerCase();
    if (!urlMinusculas.startsWith("http://") && !urlMinusculas.startsWith("https://")) {
        url = `https://${url}`;
    }

    const datos = { titulo, url }

    // some revisa si existe la url y detiene el proceso con return para no llenar la lista con enlaces repetidos
    const repetido = listaEnlaces.some((dato) => dato.url === url)
    if (repetido) {
        alert("Esta url está repetida")
        return
    } 

    // Se muestra en pantalla
    // se añade al array con push y 
    // se guarda en localStorage, usando JSON para convertir el array en texto
    crearListado(datos.titulo, datos.url)
    listaEnlaces.push(datos)
    localStorage.setItem("enlaces", JSON.stringify(listaEnlaces))

    // se limpian los campos y se pone el cursor en el primer campo
    inputtitulo.value = ""
    inputurl.value = ""
    inputtitulo.focus()
});

// Función para crear los elementos que se mostrarán en el HTML
// Al ser function, se puede llamar antes de su declaración
function crearListado(titulo, url) {

    const li = document.createElement("li")
    
    const enlace = document.createElement("a")
    enlace.textContent = titulo
    enlace.href = url
    // El enlace se abre en una pestaña nueva y protege la pestaña original frente a ciertos comportamientos de seguridad
    enlace.target = "_blank"
    enlace.rel = "noopener noreferrer"

    const btnEliminar = document.createElement("button")
    btnEliminar.textContent = "Eliminar"
    btnEliminar.classList.add("btn-eliminar")

    // Al pulsar el botón se elimina los elementos de la lista, se vuelve a filtrar la lista para dejar todos menos el que coincida con ese título y se actualiza el localStorage
    btnEliminar.addEventListener("click", () => {
        li.remove();

        listaEnlaces = listaEnlaces.filter(elemento => elemento.titulo !== titulo || elemento.url !== url)
        localStorage.setItem("enlaces", JSON.stringify(listaEnlaces))
    })

    li.appendChild(enlace)
    li.appendChild(btnEliminar)
    document.getElementById("lista").appendChild(li)
}



