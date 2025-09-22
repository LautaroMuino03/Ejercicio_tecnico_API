const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
  // obtener el token del header "Authorization"
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; 
  
  // si no hay token, devolver error 
  if (!token) {
    return res.status(401).json({ 
      error: 'Acceso denegado. Token requerido.',
      message: 'Incluye el header: Authorization: Bearer <token>'
    });
  }
  
  // verificar el token con la clave secreta
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ 
        error: 'Token inválido o expirado',
        message: 'El token no es válido o ha expirado. Haz login nuevamente.'
      });
    }
    
    // si el token es válido, agregar info del usuario 
    req.user = user;
    next(); 
  });
};

module.exports = authenticateToken;