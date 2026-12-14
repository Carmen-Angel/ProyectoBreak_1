const inputtitulo = document.getElementById("titulo");
const inputurl = document.getElementById("url");
const boton = document.getElementById("btn-incluir");

let listaEnlaces = JSON.parse(localStorage.getItem("enlaces")) || []

    listaEnlaces.forEach(datos => {
        crearListado(datos.titulo, datos.url)
    })

boton.addEventListener("click", () => {
    const titulo = inputtitulo.value.trim()
    let url = inputurl.value.trim()

    if (!titulo || !url) {
        alert("Completa el título y la URL")
        return
    }

    const urlMinusculas = url.toLowerCase();
    if (!urlMinusculas.startsWith("http://") && !urlMinusculas.startsWith("https://")) {
        url = `https://${url}`;
    }

    const datos = { titulo, url }

    const repetido = listaEnlaces.some((dato) => dato.url === url)
    if (repetido) {
        alert("Esta url está repetida")
        return
    } 

    crearListado(datos.titulo, datos.url)
    listaEnlaces.push(datos)
    localStorage.setItem("enlaces", JSON.stringify(listaEnlaces))

    inputtitulo.value = ""
    inputurl.value = ""
    inputtitulo.focus()
});

function crearListado(titulo, url) {

    const li = document.createElement("li")
    
    const enlace = document.createElement("a")
    enlace.textContent = titulo
    enlace.href = url
    enlace.target = "_blank"
    enlace.rel = "noopener noreferrer"

    const btnEliminar = document.createElement("button")
    btnEliminar.textContent = "Eliminar"

    btnEliminar.addEventListener("click", () => {
        li.remove();

        listaEnlaces = listaEnlaces.filter(elemento => elemento.titulo !== titulo || elemento.url !== url)
        localStorage.setItem("enlaces", JSON.stringify(listaEnlaces))
    })

    li.appendChild(enlace)
    li.appendChild(btnEliminar)
    document.getElementById("lista").appendChild(li)
}



