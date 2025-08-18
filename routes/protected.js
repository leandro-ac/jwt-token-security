const express = require('express');
const router = express.Router();
const authenticateToken = require('../middlewares/auth');

// Rota protegida
router.get('/', authenticateToken, (req, res) => {
  res.json({
    message: "Acesso autorizado",
    user: req.user
  });
});

module.exports = router;
