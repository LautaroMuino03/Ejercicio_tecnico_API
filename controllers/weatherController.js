const axios = require('axios');

// configuración de la API externa
const API_KEY = '9ced031082340342308074a44d5c34d5';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Endpoint para clima actual
const getWeather = async (req, res) => {
  try {
    const { city } = req.params;
    
    const response = await axios.get(
      `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric&lang=es`
    );
    
    res.json({
      city: response.data.name,
      country: response.data.sys.country,
      temperature: response.data.main.temp,
      description: response.data.weather[0].description,
      humidity: response.data.main.humidity,
      wind: response.data.wind.speed
    });
    
  } catch (error) {
    res.status(500).json({
      error: 'Error al obtener datos del clima',
      message: 'Ciudad no encontrada o error de conexión'
    });
  }
};

// Endpoint para pronóstico de 5 días
const getForecast = async (req, res) => {
  try {
    const { city } = req.params;
    
    const response = await axios.get(
      `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=es`
    );
    
    res.json({
      city: response.data.city.name,
      country: response.data.city.country,
      forecast: response.data.list.slice(0, 5) // Primeros 5 pronósticos
    });
    
  } catch (error) {
    res.status(500).json({
      error: 'Error al obtener pronóstico',
      message: error.message
    });
  }
};

// Endpoint para datos de contaminación 
const getAirQuality = async (req, res) => {
  try {
    const { city } = req.params;
    
    // primero obtener coordenadas de la ciudad
    const geoResponse = await axios.get(
      `${BASE_URL}/weather?q=${city}&appid=${API_KEY}`
    );
    
    const { lat, lon } = geoResponse.data.coord;
    
    // despues obtener calidad del aire
    const airResponse = await axios.get(
      `http://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
    );
    
    res.json({
      city: city,
      airQuality: airResponse.data.list[0].main.aqi,
      pollutants: airResponse.data.list[0].components
    });
    
  } catch (error) {
    res.status(500).json({
      error: 'Error al obtener calidad del aire',
      message: 'Datos no disponibles para esta ciudad'
    });
  }
};

module.exports = { getWeather, getForecast, getAirQuality };