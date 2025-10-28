# Proyecto - Clase 7

Scaffold de un proyecto Node.js/Express para la clase 7.

Estructura creada:

- src/
  - models/
  - services/
  - routes/
  - index.js (servidor)
- public/
  - css/
  - js/
  - index.html
- package.json
- .gitignore

Cómo instalar y ejecutar (PowerShell)

1. Abrir PowerShell en la carpeta `project`:

   cd "c:\Users\vboxuser\clase 7\project"

2. Instalar dependencias:

   npm.cmd install

3. Ejecutar el servidor (opciones simples):

- Desarrollo (usa `nodemon` para recarga automática):

  npm run dev

- Producción / ejecución simple con Node:

  npm start

- Ejecutar directamente con node (si preferís evitar los scripts):

  node src\index.js

4. Abrir el frontend en el navegador:

   http://localhost:3000/

   - Página principal: `/index.html`
   - Login: `/login.html`  (credenciales de prueba abajo)
   - Dashboard: `/dashboard.html` (requiere login)

Endpoints útiles (API)

- POST /api/login  -> iniciar sesión (body JSON { username, password })
- POST /api/logout -> cerrar sesión (Bearer token)
- GET  /api/dashboard -> datos protegidos (Bearer token)
- GET  /api/ping   -> comprobación básica
- GET  /api/items  -> items de ejemplo

Credenciales de prueba (entrega)

- usuario: `alumno`
- contraseña: `clase7`

Modo de uso rápido

1) Abrir `/login.html` y usar las credenciales de prueba.
2) Al iniciar sesión el cliente guarda un `auth_token` en `localStorage` y redirige a `/dashboard.html`.
3) Para cerrar sesión, usar el botón "Cerrar sesión" del dashboard.

Detener el servidor

- Si lo ejecutaste en la terminal actual: presiona Ctrl+C.
- Si lo ejecutaste en background (Start-Process u otro), podés buscar el proceso y terminarlo:

  # listar procesos node
  Get-Process node

  # terminar por Id (ejemplo)
  Stop-Process -Id <PID>

Notas y recomendaciones

- El mecanismo de autenticación es mock (token en memoria). No usar en producción.
- Puedes añadir un archivo `.env` y gestionar configuración con `dotenv` si se requiere.
- Para desarrollo más robusto, recomiendo usar `pm2` o servicios de Windows para ejecutar el servidor en segundo plano.

Si querés, actualizo el README con pasos para instalar `pm2` o agrego scripts de Windows para ejecutar/detener el servidor automáticamente.
