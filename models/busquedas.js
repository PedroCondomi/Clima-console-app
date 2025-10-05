const fs = require("fs");

const axios = require("axios");

class Busquedas {
  historial = [];
  dbPath = "./db/database.json";

  constructor() {
    this.leerDB();
  }

  get historialCapitalizado() {
    return this.historial.map(lugar => {
      let palabras = lugar.split(" ");
      palabras = palabras.map(p => p[0].toUpperCase() + p.substring(1));

      return palabras.join(" ");
    });
  }

  get paramsMapbox() {
    return {
      access_token: process.env.MAPBOX_KEY,
      limit: 5,
      language: "es",
    };
  }

  async ciudad(lugar = "") {
    try {
      // peticion http
      const instance = axios.create({
        baseURL: `https://api.mapbox.com/search/geocode/v6/forward?q=${lugar}`,
        params: this.paramsMapbox,
      });

      // ejecucion peticion http
      const resp = await instance.get();
      return resp.data.features.map(lugar => ({
        id: lugar.id,
        nombre: lugar.properties.full_address,
        lng: lugar.properties.coordinates.longitude,
        lat: lugar.properties.coordinates.latitude,
      }));

      // retornar todos los lugares que coincidan
      // return [];
    } catch (err) {
      return [];
    }
  }

  get paramsOpenWeather() {
    return {
      appid: process.env.OPENWEATHER_KEY,
      lang: "es",
      units: "metric",
    };
  }

  async climaLugar(lat, lon) {
    try {
      // instance axios.create()
      const instance = axios.create({
        baseURL: `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}`,
        params: this.paramsOpenWeather,
      });
      // resp.data
      const resp = await instance.get();
      const { weather, main } = resp.data;
      return {
        temp: `${main.temp} °C`.yellow,
        min: `${main.temp_min} °C`.yellow,
        max: `${main.temp_max} °C`.yellow,
        desc: `${weather[0].description}.`.green,
      };
    } catch (err) {
      console.log(err);
    }
  }

  agregarHistorial(lugar = "") {
    if (this.historial.includes(lugar.toLocaleLowerCase())) {
      return;
    }
    // Limitar a 6 el historial
    this.historial = this.historial.splice(0, 5);

    this.historial.unshift(lugar.toLocaleLowerCase());
    // Grabar en DB
    this.guardarDB();
  }

  guardarDB() {
    const payload = {
      historial: this.historial,
    };

    fs.writeFileSync(this.dbPath, JSON.stringify(payload));
  }

  leerDB() {
    if (!fs.existsSync(this.dbPath)) return;

    const info = fs.readFileSync(this.dbPath, { encoding: "utf-8" });
    const data = JSON.parse(info);
    this.historial = data.historial;
  }
}

module.exports = Busquedas;
