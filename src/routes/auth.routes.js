const express = require('express');
const authController = require('../controllers/auth.controller');
const validateAuthFields = require('../middlewares/validation.middleware');

const router = express.Router();

// Ruta para registrar un nuevo usuario.
router.post('/register', validateAuthFields, authController.register);

// Ruta para autenticar un usuario existente.
router.post('/login', validateAuthFields, authController.login);

module.exports = router;
