# Formulario de Login con Variables de Entorno  
Proyecto realizado con **HTML + JavaScript** para demostrar el uso de **variables de entorno** y el control de versiones con Git y GitHub.

## 📌 Objetivo del proyecto
El objetivo es crear un formulario de login que:
- Envíe los datos de usuario y contraseña a una URL configurada mediante una variable de entorno (`SERVER_URL`).
- Muestre o no los placeholders de los campos según otra variable de entorno (`SHOW_PLACEHOLDERS`).

Además, se aplicó control de versiones usando:
- Ramas para cada funcionalidad
- Commits descriptivos
- Fusión (merge) a la rama principal `main`
- Trabajo colaborativo

---

# 🗂️ Estructura del proyecto

---

# ⚙️ Variables de Entorno
Este proyecto utiliza un archivo `.env` para configurar el comportamiento del login.

### 1. `SERVER_URL`
URL del servidor donde se envía la petición POST del login.

Ejemplo:

### 2. `SHOW_PLACEHOLDERS`
Activa o desactiva los placeholders del formulario.


Si se pone `false`, los campos aparecerán sin placeholder.

---

# 🖥️ Cómo ejecutar el proyecto
1. Clonar el repositorio:

2. Entrar al proyecto:

3. Abrir el archivo `index.html` en un navegador.

> Nota: Para que funcione la lectura del archivo `.env`, se recomienda usar una extensión de servidor local como Live Server (VS Code).

---

# 🌿 Ramas creadas
Este proyecto implementó dos ramas principales, como lo pide la actividad:

### ✔ `feature/env_var_server`
Responsable de implementar:
- Lectura del archivo `.env`
- Uso de la variable `SERVER_URL`
- Estructura inicial del formulario y JavaScript base

### ✔ `feature/env_var_placeholder`
Responsable de implementar:
- Variable `SHOW_PLACEHOLDERS`
- Función `applyPlaceholders()`
- Integración con `loadEnv()`

Ambas ramas fueron fusionadas en la rama principal:

### ✔ `main`

---

# 🔀 Proceso de Git utilizado
1. Se creó el repositorio vacío en GitHub.  
2. Se clonó el repositorio en la computadora.  
3. Se crearon las ramas de trabajo mediante:
4. Se hicieron commits por funcionalidad.  
5. Se subieron ambas ramas al repositorio remoto.  
6. Se fusionaron ambas a la rama `main`:
7. Se subió la rama `main`:

---

# 👥 Trabajo Colaborativo
Este proyecto está preparado para permitir que otro compañero:
- Clone el repositorio  
- Cree ramas adicionales  
- Haga pull requests  
- Revise y fusione cambios  

---

# 📸 Capturas requeridas para la entrega
Para completar tu entrega debes subir:

1. Captura del repositorio en GitHub  
2. Captura del archivo `.env`  
3. Captura del formulario funcionando (con placeholders ON)  
4. Captura del formulario sin placeholders (SHOW_PLACEHOLDERS=false)  
5. Captura del archivo `script.js`  
6. Captura del historial de ramas en GitHub  
7. Captura de los merges exitosos en `main`  
8. Captura del README en el repositorio  

---

# ✔ Estado final
Proyecto completado con éxito.  
Se cumplen todos los requisitos de la actividad:  
- Variables de entorno  
- Ramas Git  
- Fusión a main  
- Documentación  
- Formulario funcional  

---


---

# 🎉 Listo, Gonzalo
Sólo te falta:

✔ Crear el archivo: `README.md`  
✔ Pegar ese contenido  
✔ Hacer commit  
✔ Subirlo a `main`:

