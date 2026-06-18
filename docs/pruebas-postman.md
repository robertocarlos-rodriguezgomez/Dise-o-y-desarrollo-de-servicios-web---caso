# Guia de pruebas en Postman

Esta guia permite validar los servicios de registro e inicio de sesion de la API REST.

## Configuracion inicial

1. Abrir una terminal en la carpeta `servicio-autenticacion`.
2. Instalar dependencias:

```bash
npm install
```

3. Ejecutar el servidor:

```bash
npm run dev
```

4. Confirmar que la URL base sea:

```text
http://localhost:3000
```

En Postman, seleccionar siempre:

- Metodo segun el caso de prueba.
- Pestaña `Body`.
- Opcion `raw`.
- Formato `JSON`.
- Header automatico `Content-Type: application/json`.

## 1. Registro exitoso

Metodo:

```http
POST
```

URL:

```text
http://localhost:3000/api/auth/register
```

Body:

```json
{
  "usuario": "roberto",
  "password": "123456"
}
```

Resultado esperado:

Codigo HTTP:

```text
201 Created
```

Respuesta:

```json
{
  "success": true,
  "message": "Usuario registrado correctamente"
}
```

## 2. Registro duplicado

Enviar nuevamente la misma solicitud del registro exitoso.

Metodo:

```http
POST
```

URL:

```text
http://localhost:3000/api/auth/register
```

Body:

```json
{
  "usuario": "roberto",
  "password": "123456"
}
```

Resultado esperado:

Codigo HTTP:

```text
409 Conflict
```

Respuesta:

```json
{
  "success": false,
  "message": "El usuario ya existe"
}
```

## 3. Login exitoso

Metodo:

```http
POST
```

URL:

```text
http://localhost:3000/api/auth/login
```

Body:

```json
{
  "usuario": "roberto",
  "password": "123456"
}
```

Resultado esperado:

Codigo HTTP:

```text
200 OK
```

Respuesta:

```json
{
  "success": true,
  "message": "Autenticación satisfactoria"
}
```

## 4. Login con contraseña incorrecta

Metodo:

```http
POST
```

URL:

```text
http://localhost:3000/api/auth/login
```

Body:

```json
{
  "usuario": "roberto",
  "password": "000000"
}
```

Resultado esperado:

Codigo HTTP:

```text
401 Unauthorized
```

Respuesta:

```json
{
  "success": false,
  "message": "Error en la autenticación"
}
```

## 5. Login con usuario inexistente

Metodo:

```http
POST
```

URL:

```text
http://localhost:3000/api/auth/login
```

Body:

```json
{
  "usuario": "andres",
  "password": "123456"
}
```

Resultado esperado:

Codigo HTTP:

```text
401 Unauthorized
```

Respuesta:

```json
{
  "success": false,
  "message": "Error en la autenticación"
}
```

## Prueba adicional: campos obligatorios

Metodo:

```http
POST
```

URL:

```text
http://localhost:3000/api/auth/register
```

Body:

```json
{
  "usuario": "roberto"
}
```

Resultado esperado:

Codigo HTTP:

```text
400 Bad Request
```

Respuesta:

```json
{
  "success": false,
  "message": "Todos los campos son obligatorios"
}
```
