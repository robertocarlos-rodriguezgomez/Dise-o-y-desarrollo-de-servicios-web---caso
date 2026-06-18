const authForm = document.getElementById('authForm');
const registerButton = document.getElementById('registerButton');
const responseMessage = document.getElementById('responseMessage');
const statusDot = document.getElementById('statusDot');

const setResponse = (success, message) => {
  responseMessage.textContent = message;
  statusDot.className = success ? 'status-dot success' : 'status-dot error';
};

const getCredentials = () => {
  return {
    usuario: document.getElementById('usuario').value.trim(),
    password: document.getElementById('password').value.trim()
  };
};

const sendAuthRequest = async (endpoint) => {
  try {
    const credentials = getCredentials();

    // Envia usuario y contraseña al servicio web correspondiente.
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(credentials)
    });

    const data = await response.json();
    setResponse(data.success, data.message);
  } catch (error) {
    setResponse(false, 'No fue posible conectar con el servicio web');
  }
};

registerButton.addEventListener('click', () => {
  sendAuthRequest('/api/auth/register');
});

authForm.addEventListener('submit', (event) => {
  event.preventDefault();
  sendAuthRequest('/api/auth/login');
});
