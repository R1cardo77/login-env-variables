let ENV = {};

// Cargar variables del archivo .env
async function loadEnv() {
    const response = await fetch('.env');
    const text = await response.text();

    text.split('\n').forEach(line => {
        const [key, value] = line.split('=');
        if (key && value) ENV[key.trim()] = value.trim();
    });

    applyPlaceholders(); 
}

// Aplicar placeholders según la variable de entorno
function applyPlaceholders() {
    if (ENV.SHOW_PLACEHOLDERS === "true") {
        document.getElementById('username').placeholder = "Ingresa tu usuario";
        document.getElementById('password').placeholder = "Ingresa tu contraseña";
    } else {
        document.getElementById('username').placeholder = "";
        document.getElementById('password').placeholder = "";
    }
}

async function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    document.getElementById("status").innerText = "Enviando...";

    const response = await fetch(ENV.SERVER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });

    const data = await response.json();

    document.getElementById("status").innerText =
        "Respuesta: " + JSON.stringify(data);
}

// Ejecutar al iniciar
loadEnv();
