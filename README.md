# jwt-token-security

## Como rodar o servidor
node index.js

## Gerar o token JWT
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"username":"leandro","password":"password123"}'

## Testar em Rota Vulnerável
curl -X GET http://localhost:3000/vulnerable \
  -H "Authorization: Bearer <TOKEN GERADO>"

## Testar em Rota Protegida
curl -X GET http://localhost:3000/protected \
  -H "Authorization: Bearer <TOKEN GERADO>"