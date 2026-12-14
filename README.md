# Dashboard
Panel de control en una aplicación web que muestra en la página principal:
- la fecha y hora actual con frases según el momento del día, 
- la previsión del tiempo según la ubicación, 
- un creador de contraseñas y 
- campos para introducir enlaces de interés que se mostrarán a medida que se añaden. 
Se incluyen vinculos para acceder a las páginas de reloj, contraseña, enlaces y tiempo metereológico de manera independiente.

## Tecnología usada
HTML, CSS, JavaScript y APIs

## Estructura de carpetas y archivos
- css - contienen los archivos de reseteado de los estilos y una hoja de estilo por cada bloque
- scripts - contienen los archivos javaScript por cada una de los bloques y el fondo
- imagenes - contienen 10 imagenes que se usarán como fondo en cada una de las páginas
- reloj.html para el reloj y la fecha
- tiempo.html para la estación meteorológica
- claves.html para el creador de contraseñas
- enlaces.html para la lista de enlaces 
- index.html para agrupar todos los bloques, actuando como tablero principal

## Funcionalidades

### Reloj
Página con la fecha y la hora actual, según ubicación y que se actualiza cada segundo.
Según el momento del día se muestra una serie de mensajes o recordatorios.

### Generador de contraseñas
Página con un campo donde introducir el número de caracteres que se desea para la contraseña.

### Listado de enlaces de interés
Página con dos campos para la entrada de un título y un URL, un botón para añadir a la lista con su link y al pulsar te lleva a esa página.
Cada elemento tiene un botón para eliminarlo.