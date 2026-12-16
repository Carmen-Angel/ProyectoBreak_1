const comprobacion = document.getElementById("resultado")
const localidad = document.getElementById("ciudad")
const temperatura = document.getElementById("temperatura")
const estado = document.getElementById("estado")
const icono = document.getElementById("icono")
const lluvia = document.getElementById("lluvia")
const humedad = document.getElementById("humedad")
const viento = document.getElementById("viento")
const horas = document.getElementById("horas")

const apiKey = "88c0b4860b7d47dc9dd131355261512"
const ciudad = "Sevilla"

async function pedirTiempo() {
    try {
        const respuesta = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${ciudad}&lang=es&aqi=no`)

        if (!respuesta.ok) {
            throw new Error (`Error en la petición: ${respuesta.status}`)
        }

        const datos = await respuesta.json()

        const horaLocalApi = datos.location.localtime
        const parteHoraLocal = Number(horaLocalApi.split(" ")[1].split(":")[0])
        
        localidad.textContent = `${datos.location.name}. ${datos.location.country} ${horaLocalApi}`
        temperatura.textContent = `${datos.current.temp_c} ºC`
        icono.src = datos.current.condition.icon
        icono.alt = datos.current.condition.text
        estado.textContent = datos.current.condition.text
        lluvia.textContent = `${datos.current.precip_mm} mm`
        humedad.textContent = `${datos.current.humidity} %`
        viento.textContent = `${datos.current.wind_kph} km/h`

        const tiempoHoras = datos.forecast.forecastday[0].hour
        
        const previsionHoras = tiempoHoras.filter( hora => {
            const horaApi = Number(hora.time.split(" ")[1].split(":")[0])
            return horaApi > parteHoraLocal
        })

        previsionHoras.forEach(dato => {
            const fecha = dato.time
            const parteHora = fecha.split(" ")

            const contenedorHoras = document.createElement("div")

            const iconoHoras = document.createElement("img")
            iconoHoras.src = dato.condition.icon
            iconoHoras.alt = `Icono de ${dato.condition.text}`

            const hora = document.createElement("p")
            hora.textContent = `${parteHora[1]} - ${dato.temp_c}ºC`

            contenedorHoras.append(iconoHoras, hora)
            horas.append(contenedorHoras)
        });

    } catch (error) {
        comprobacion.textContent = `Error: ${error.message}`
    } finally {
        console.log("Operación finalizada")
    }
}

pedirTiempo()