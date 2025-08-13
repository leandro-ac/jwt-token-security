const express = require('express');
const authenticateToken = require('../middlewares/auth');
const router = express.Router();

// Rota segura: valida token corretamente usando middleware
router.get('/', authenticateToken, (req, res) => {
  res.send(`SEGURO: Olá ${req.user.username}, você acessou uma rota protegida com verificação de token.`);
});

module.exports = router;
