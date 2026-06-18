const users = require('../data/users');

const findUserByUsername = (usuario) => {
  return users.find((user) => user.usuario === usuario);
};

const registerUser = (usuario, password) => {
  const existingUser = findUserByUsername(usuario);

  if (existingUser) {
    return {
      success: false,
      message: 'El usuario ya existe'
    };
  }

  // Guarda el usuario en memoria para cumplir el alcance de la evidencia sin base de datos.
  users.push({
    usuario,
    password
  });

  return {
    success: true,
    message: 'Usuario registrado correctamente'
  };
};

const loginUser = (usuario, password) => {
  const existingUser = findUserByUsername(usuario);

  if (!existingUser || existingUser.password !== password) {
    return {
      success: false,
      message: 'Error en la autenticación'
    };
  }

  return {
    success: true,
    message: 'Autenticación satisfactoria'
  };
};

module.exports = {
  registerUser,
  loginUser
};
