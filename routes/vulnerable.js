const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

router.get('/', (req, res) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).send('Token não informado');

  const token = authHeader.replace('Bearer ', '');

  // jwt.decode não valida a assinatura — simula vulnerabilidade alg:none
  const decoded = jwt.decode(token, { complete: true });

  if (!decoded) return res.status(401).send('Token inválido');

  // Aceita qualquer token que tenha username, sem verificar assinatura
  if (decoded.payload && decoded.payload.username) {
    return res.send(`VULNERÁVEL: Token aceito sem verificação para usuário ${decoded.payload.username}`);
  }

  return res.status(403).send('Acesso negado');
});

module.exports = router;