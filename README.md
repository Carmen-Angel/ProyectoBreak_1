# Dashboard
Aplicación web que muestra en la página principal:
- la fecha y hora actual con frases según el momento del día, 
- la previsión del tiempo para la ciudad definida en el código, 
- un creador de contraseñas y 
- campos para introducir enlaces de interés que se mostrarán a medida que se añaden.

Se incluyen vínculos para acceder a las páginas de reloj, contraseña, enlaces y tiempo meteorológico de manera independiente.

## Ver en línea
[Ver el dashboard](https://carmen-angel.github.io/ProyectoBreak_1/)

## Tecnología usada
HTML, CSS, JavaScript y API de clima (WeatherAPI)

## Estructura de carpetas y archivos
- css - contienen un archivo general para todas las páginas, y varias hojas de estilo para los fondos, el index y el reloj
- scripts - contienen los archivos javaScript por cada uno de los bloques y el fondo
- imagenes - contienen 10 imágenes que se usarán como fondo en cada una de las páginas
- reloj.html para el reloj y la fecha
- tiempo.html para la estación meteorológica
- claves.html para el creador de contraseñas
- enlaces.html para la lista de enlaces 
- index.html para agrupar todos los bloques, actuando como tablero principal

## Funcionalidades

### Página principal (Dashboard)
Muestra los cuatro módulos para consultarlos de un vistazo.
Cada herramienta tiene su propia ruta o enlace en el pie de página.

### Reloj
Página con la fecha y la hora en tiempo real, según ubicación y que se actualiza cada segundo.
Según el momento del día se muestra una serie de mensajes o recordatorios.

### Generador de contraseñas
Página con un campo donde introducir el número de caracteres que se desea para la contraseña, que se genera al pulsar en el botón.

### Listado de enlaces de interés
Página con dos campos para la entrada de un título y un URL, un botón para añadir a la lista con su link y al pulsar te lleva a esa página.
Cada elemento tiene un botón para eliminarlo.

### Estación meteorológica
Consulta datos del clima actual (temperatura, humedad, viento, precipitaciones y estado) para Sevilla.
Muestra una previsión por horas.

## Instalación y uso

### Clonar el repositorio
```
git clone https://github.com/Carmen-Angel/ProyectoBreak_1.git
```

### Uso
En la pantalla se puede ver el reloj y el tiempo meteorológico de la ciudad de Sevilla.

Se puede introducir entre 12 y 50 caracteres para generar una contraseña, pulsando el botón de generar.

Se pueden ingresar un nombre y una url que se guardarán en el localStorage y se muestran en pantalla.

Junto a cada línea existe un botón para eliminarlas tanto del localStorage como de pantalla.

En la parte inferior se pueden ver iconos que enlazan a cada herramienta.
- El candado te lleva a la página de contraseñas,
- El icono de lista te lleva a las listas de interés, que permite ver los guardados e ingresar nuevas url
- El icono de reloj, al reloj digital, y
- El icono a la página del tiempo y la previsión.

En cada una de estas páginas, en la parte inferior de la ventana:
- Se puede volver al inicio, mediante el icono de flecha hacia la izquierda. 
- Y acceder a las demás herramientas.

### Advertencias
Los enlaces guardadas se quedan en el navegador de cada usuario.

Si alguien abre el proyecto desde una carpeta local y guardas enlaces, no se verán si lo abren desde el Live Server de VS code.

## Autora
Carmen Ángel Gómez