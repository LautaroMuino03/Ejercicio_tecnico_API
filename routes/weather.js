const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/auth.js');
const { getWeather, getForecast, getAirQuality } = require('../controllers/weatherController.js');

// estos endpoints necesitan autenticación JWT
router.get('/:city', authenticateToken, getWeather);
router.get('/:city/forecast', authenticateToken, getForecast);
router.get('/:city/air-quality', authenticateToken, getAirQuality);

module.exports = router;