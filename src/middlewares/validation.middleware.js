const validateAuthFields = (req, res, next) => {
  const { usuario, password } = req.body;

  // Verifica que los datos minimos requeridos lleguen antes de procesar la solicitud.
  if (!usuario || !password) {
    return res.status(400).json({
      success: false,
      message: 'Todos los campos son obligatorios'
    });
  }

  return next();
};

module.exports = validateAuthFields;
