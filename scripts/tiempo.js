// llamada al DOM
const comprobacion = document.getElementById("comprobacion")
const localidad = document.getElementById("ciudad")
const temperatura = document.getElementById("temperatura")
const estado = document.getElementById("estado")
const icono = document.getElementById("icono")
const lluvia = document.getElementById("lluvia")
const humedad = document.getElementById("humedad")
const viento = document.getElementById("viento")
const horas = document.getElementById("horas")

// Se definen la apiKey y la ciudad para cambiar fácilmente los datos
const apiKey = "88c0b4860b7d47dc9dd131355261512"
const ciudad = "Sevilla"

// función asíncrona
//async y await con fetch permite esperar la respuesta HTTP y su conversión a JSON sin bloquear el hilo principal
async function pedirTiempo() {
    // try ejecuta la petición y pinta los datos
    try {
        const respuesta = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${ciudad}&lang=es&aqi=no`)

        // fetch solo lanza error si hay fallo de red, 
        // comprobar respuesta.ok fuerza a entrar en el catch ante respuestas HTTP erróneas
        if (!respuesta.ok) {
            throw new Error (`Error en la petición: ${respuesta.status}`)
        }

        const datos = await respuesta.json()

        // la Api devuelve los datos en el formato "YYYY-MM-DD HH:MM"
        const horaLocalApi = datos.location.localtime
        // el primer split extrae HH:MM de la fecha, el segundo la "HH"
        // Number lo convierte en número para la comparación
        const parteHoraLocal = Number(horaLocalApi.split(" ")[1].split(":")[0])
        
        // textContent inserta los datos
        localidad.textContent = `${datos.location.name}. ${datos.location.country} ${horaLocalApi}`
        temperatura.textContent = `${datos.current.temp_c} ºC`
        // anteponer https: a la ruta que devuelve WeatherAPI asegura que carguen tanto en local como en servidores con HTTPS
        icono.src = `https:${datos.current.condition.icon}`
        icono.alt = datos.current.condition.text
        estado.textContent = datos.current.condition.text
        lluvia.textContent = `Precipitaciones ${datos.current.precip_mm} mm`
        humedad.textContent = `Humedad ${datos.current.humidity} %`
        viento.textContent = `Viento ${datos.current.wind_kph} km/h`

        const tiempoHoras = datos.forecast.forecastday[0].hour
        
        // Filtrado del array para obtener las horas posteriores a la hora actual
        const previsionHoras = tiempoHoras.filter( hora => {
            const horaApi = Number(hora.time.split(" ")[1].split(":")[0])
            return horaApi > parteHoraLocal
        })

        // Recorre cada hora futura filtrada y construye el bloque HTML para cada una
        previsionHoras.forEach(dato => {
            // extrae la hora
            const fecha = dato.time
            const parteHora = fecha.split(" ")

            // crea los elementos HTML en memoria
            const contenedorHoras = document.createElement("div")

            const iconoHoras = document.createElement("img")
            iconoHoras.src = `https:${dato.condition.icon}`
            iconoHoras.alt = `Icono de ${dato.condition.text}`

            const hora = document.createElement("p")
            hora.textContent = `${parteHora[1]} - ${dato.temp_c}ºC`

            // monta la estructura e inserta en el DOM
            contenedorHoras.append(iconoHoras, hora)
            horas.append(contenedorHoras)
        });

    // catch captura fallos de red, errores HTTP o de parseo y muestra un mensaje visible
    } catch (error) {
        comprobacion.textContent = `Error: ${error.message}`
    // finally deja constancia en consola de que el intento terminó, haya ido bien o mal
    } finally {
        console.log("Operación finalizada")
    }
}

pedirTiempo()