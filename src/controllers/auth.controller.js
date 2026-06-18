const authService = require('../services/auth.service');

const register = (req, res) => {
  try {
    // Obtiene las credenciales enviadas por el cliente en el cuerpo de la solicitud.
    const { usuario, password } = req.body;

    // Delega la logica de registro al servicio para mantener el controlador limpio.
    const result = authService.registerUser(usuario, password);

    if (!result.success) {
      // Retorna conflicto cuando el usuario ya se encuentra registrado.
      return res.status(409).json(result);
    }

    // Retorna creado cuando el usuario se registra correctamente.
    return res.status(201).json(result);
  } catch (error) {
    // Captura errores inesperados y responde siempre en formato JSON.
    return res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

const login = (req, res) => {
  try {
    // Obtiene el usuario y la contraseña enviados para iniciar sesion.
    const { usuario, password } = req.body;

    // Valida las credenciales usando el servicio de autenticacion.
    const result = authService.loginUser(usuario, password);

    if (!result.success) {
      // Retorna no autorizado cuando el usuario no existe o la contraseña es incorrecta.
      return res.status(401).json(result);
    }

    // Retorna OK cuando la autenticacion es satisfactoria.
    return res.status(200).json(result);
  } catch (error) {
    // Captura errores inesperados y evita exponer detalles internos al cliente.
    return res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

module.exports = {
  register,
  login
};
