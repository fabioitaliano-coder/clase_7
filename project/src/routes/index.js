const express = require('express');
const crypto = require('crypto');
const router = express.Router();
const sampleService = require('../services/sampleService');

// --- Simple token-based auth (in-memory) ---
// Nota: para la entrega de la clase usamos un mecanismo sencillo en memoria.
const tokens = new Map(); // token -> username

function generateToken() {
  return crypto.randomBytes(24).toString('hex');
}

function authMiddleware(req, res, next) {
  const auth = req.get('authorization') || '';
  const match = auth.match(/^Bearer (.+)$/);
  if (!match) return res.status(401).json({ error: 'No token provided' });
  const token = match[1];
  const user = tokens.get(token);
  if (!user) return res.status(401).json({ error: 'Invalid token' });
  req.user = user;
  next();
}

// Ruta simple de comprobación
router.get('/ping', (req, res) => {
  res.json({ ping: 'pong' });
});

// Ejemplo: obtener items desde el servicio (pública)
router.get('/items', (req, res) => {
  const items = sampleService.getItems();
  res.json(items);
});

// POST /api/login -> { token }
// Credenciales de ejemplo: username=alumno, password=clase7
router.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: 'username and password required' });

  // Validación simple (para la entrega de clase)
  if (username === 'alumno' && password === 'clase7') {
    const token = generateToken();
    tokens.set(token, username);
    return res.json({ token });
  }

  return res.status(401).json({ error: 'Invalid credentials' });
});

// POST /api/logout
router.post('/logout', authMiddleware, (req, res) => {
  // eliminar todos los tokens del usuario actual (simple)
  for (const [t, u] of tokens.entries()) {
    if (u === req.user) tokens.delete(t);
  }
  res.json({ ok: true });
});

// GET /api/dashboard -> protegido
router.get('/dashboard', authMiddleware, (req, res) => {
  // Datos de ejemplo para el dashboard
  const data = {
    user: req.user,
    message: `Bienvenido al dashboard, ${req.user}`,
    stats: {
      itemsCount: sampleService.getItems().length,
      lastLogin: new Date().toISOString()
    }
  };
  res.json(data);
});

module.exports = router;
