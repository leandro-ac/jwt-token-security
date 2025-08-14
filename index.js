require("dotenv").config();
const express = require("express");
const jwt = require("jsonwebtoken");
const bodyParser = require("body-parser");
const fs = require("fs");
const https = require("https");

const authenticateToken = require("./middlewares/auth");
const vulnerableRoute = require("./routes/vulnerable");

const app = express();
app.use(bodyParser.json());

// Usuário fictício para teste
const users = [
  {
    id: 1,
    username: "leandro",
    password: "password123"
  }
];

// Rota de login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) {
    return res.status(401).send("Usuário ou senha inválidos");
  }

  // Cria token JWT
  const token = jwt.sign(
    { id: user.id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token });
});

// Rota protegida usando middleware externo
app.get("/protected", authenticateToken, (req, res) => {
  res.json({
    message: "Acesso autorizado",
    user: req.user
  });
});

// Rota vulnerável simulando falha de verificação
app.use("/vulnerable", vulnerableRoute);

// Servidor HTTP
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor HTTP rodando na porta ${PORT}`);
});

// Servidor HTTPS
const httpsOptions = {
  key: fs.readFileSync("certs/key.pem"),
  cert: fs.readFileSync("certs/cert.pem")
};
const HTTPS_PORT = process.env.HTTPS_PORT || 3443;
https.createServer(httpsOptions, app).listen(HTTPS_PORT, () => {
  console.log(`Servidor HTTPS rodando na porta ${HTTPS_PORT}`);
});
