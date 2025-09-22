# API del Clima - Ejercicio Técnico

API REST desarrollada en Node.js con Express que proporciona información meteorológica de OpenWeatherMap, protegida con autenticación JWT.

## Tecnologías

- Node.js + Express
- JWT para autenticación
- OpenWeatherMap API
- Axios para peticiones HTTP

## Instalación

```powershell
npm install
```

Crear archivo `.env`:
```env
JWT_SECRET=mi_clave_secreta
PORT=3000
```

Ejecutar:
```powershell
node server.js
```

La API estará en: `http://localhost:3000`

## Autenticación

**POST** `/login`

Credenciales de prueba:
- Usuario: `admin`
- Contraseña: `secret`

**Ejemplo en Postman:**
- Método: `POST`
- URL: `http://localhost:3000/login`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "username": "admin",
  "password": "secret"
}
```

Respuesta:
```json
{
  "success": true,
  "message": "Login exitoso",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "expiresIn": "1 hora"
}
```

## Endpoints del Clima

 **Todos requieren el header:** `Authorization: Bearer <token>`

### Clima actual
```
GET /weather/:city
```

### Pronóstico 5 días
```
GET /weather/:city/forecast
```

### Calidad del aire
```
GET /weather/:city/air-quality
```

## Ejemplo de uso con Postman

### 1. Obtener token
- **POST** `http://localhost:3000/login`
- Body: `{"username": "admin", "password": "secret"}`

### 2. Consultar clima 
- **GET** `http://localhost:3000/weather/Madrid`
- Headers: `Authorization: Bearer <tu_token>`


## Funcionalidades implementadas

- Autenticación JWT
- Proteccion de Middleware 
- Integración con OpenWeatherMap
- Manejo de errores
- Implementacion de Endpoints 






