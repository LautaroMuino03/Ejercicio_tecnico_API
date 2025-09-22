require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth.js');
const weatherRoutes = require('./routes/weather.js');
const authenticateToken = require('./middleware/auth.js');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use('/login', authRoutes);

// Routes protegidas (se necesita de autenticacion JWT)
app.use('/weather', authenticateToken, weatherRoutes);

// Ruta de verificación
app.get('/', (req, res) => {
  res.json({ 
    message: 'API funcionando correctamente',
    endpoints: {
      login: 'POST /login',
      weather: 'GET /weather/:city (requiere JWT)',
      forecast: 'GET /weather/:city/forecast (requiere JWT)',
      airQuality: 'GET /weather/:city/air-quality (requiere JWT)'
    }
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});