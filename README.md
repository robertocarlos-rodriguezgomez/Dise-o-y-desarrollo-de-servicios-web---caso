# Servicio de autenticacion

API REST desarrollada con Node.js y Express.js para la evidencia SENA **GA7-220501096-AA5-EV01 - Diseño y desarrollo de servicios web - caso**.

El proyecto permite registrar usuarios e iniciar sesion validando usuario y contraseña. Para esta evidencia no se utiliza base de datos; los usuarios se almacenan temporalmente en memoria mediante un arreglo JavaScript.

## Tecnologias utilizadas

- Node.js
- Express.js
- JavaScript
- Nodemon

## Requisitos

- Tener instalado Node.js.
- Tener instalado npm.
- Usar un cliente HTTP como Postman, Thunder Client o curl para probar los endpoints.

## Instalacion

Desde la terminal, ingresar a la carpeta del proyecto:

```bash
cd servicio-autenticacion
```

Instalar las dependencias:

```bash
npm install
```

## Ejecucion

Ejecutar en modo desarrollo con Nodemon:

```bash
npm run dev
```

Ejecutar en modo produccion:

```bash
npm start
```

La API quedara disponible en:

```text
http://localhost:3000
```

## Endpoints disponibles

### Ruta base

```http
GET /
```

Respuesta esperada:

```json
{
  "success": true,
  "message": "API de autenticacion funcionando correctamente"
}
```

### Registrar usuario

```http
POST /api/auth/register
```

Body JSON:

```json
{
  "usuario": "roberto",
  "password": "123456"
}
```

Respuesta exitosa:

```json
{
  "success": true,
  "message": "Usuario registrado correctamente"
}
```

Respuesta cuando el usuario ya existe:

```json
{
  "success": false,
  "message": "El usuario ya existe"
}
```

Respuesta cuando falta informacion:

```json
{
  "success": false,
  "message": "Todos los campos son obligatorios"
}
```

### Iniciar sesion

```http
POST /api/auth/login
```

Body JSON:

```json
{
  "usuario": "roberto",
  "password": "123456"
}
```

Respuesta exitosa:

```json
{
  "success": true,
  "message": "Autenticación satisfactoria"
}
```

Respuesta cuando el usuario no existe o la contraseña es incorrecta:

```json
{
  "success": false,
  "message": "Error en la autenticación"
}
```

## Resultados esperados

- El sistema registra usuarios nuevos cuando se envia usuario y password.
- El sistema impide registrar dos veces el mismo usuario.
- El sistema permite iniciar sesion cuando las credenciales son correctas.
- El sistema rechaza el inicio de sesion cuando el usuario no existe.
- El sistema rechaza el inicio de sesion cuando la contraseña es incorrecta.
- Todas las respuestas se entregan en formato JSON.

## Notas sobre persistencia

Los datos se almacenan en memoria en el archivo `src/data/users.js` usando:

```javascript
const users = [];
```

Esto significa que los usuarios registrados se eliminan cuando el servidor se reinicia. Este comportamiento es intencional porque la evidencia no requiere base de datos.
