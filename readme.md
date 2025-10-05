# App de Clima en Consola

Aplicación de línea de comandos para consultar el clima actual en cualquier ciudad del mundo, utilizando las APIs de **MapBox** y **OpenWeatherMap**. Además, mantiene un historial de las últimas 5 búsquedas realizadas.

## Características

- Búsqueda de clima por nombre de ciudad.
- Los resultados incluyen:
  - Latitud y longitud
  - Temperatura actual
  - Temperatura mínima y máxima
  - Estado general del clima (por ejemplo: "lluvia", "despejado", etc.)
- Historial de las últimas 5 búsquedas realizadas, con persistencia entre ejecuciones.

## Tecnologías usadas

- [Node.js](https://nodejs.org/)
- [MapBox API](https://docs.mapbox.com/api/)
- [OpenWeatherMap API](https://openweathermap.org/api)
- [Inquirer](https://www.npmjs.com/package/inquirer) para la interacción con el usuario en consola
- [dotenv](https://www.npmjs.com/package/dotenv) para manejo de variables de entorno
- [fs](https://nodejs.org/api/fs.html) para guardar el historial en un archivo local

## Instalación

1. Clona el repositorio:

```bash
git clone https://github.com/PedroCondomi/Clima-console-app.git
Abrir una terminal y ejecutar node index.js
```
