const jwt = require('jsonwebtoken');

const login = (req, res) => {
  try {
    const { username, password } = req.body;
    
    // verifica credenciales
    if (username === 'admin' && password === 'secret') {
      // se crea el token JWT válido por 1 hora
      const token = jwt.sign(
        { 
          username: username,
          role: 'admin' 
        },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
      );
      // credenciales correctas
      res.json({
        success: true,
        message: 'Login exitoso',
        token: token,
        expiresIn: '1 hora'
      });
      
    } else {
      // credenciales incorrectas
      res.status(401).json({
        success: false,
        error: 'Credenciales inválidas',
        message: 'Usuario o contraseña incorrectos'
      });
    }
    
  } catch (error) {
    res.status(500).json({
      error: 'Error interno del servidor',
      message: error.message
    });
  }
};

module.exports = { login };