# Trabalho de auditoria e segurança da informação
## SQL injection
### Como executar?
- Digite no terminal o comando:
  ```bash
  docker compose up --build
  ```
- Acesse no navegador `http://localhost:3000`

---

### Comandos para testar no navegador

#### Consultas normais
```
http://localhost:3000/?id=1
http://localhost:3000/?id=2
http://localhost:3000/?id=3
```

#### Ataques SQL Injection
```
http://localhost:3000/?id=' OR '1'='1
http://localhost:3000/?id=' OR '1'='1' --
http://localhost:3000/?id=' UNION SELECT id,username,email FROM users --
http://localhost:3000/?id=999
```

---

### Aplicando a correção (para o vídeo)

No arquivo `app.js`, dentro da rota `/user`, **comente** as linhas vulneráveis e **descomente** a correção:

```js
// ANTES (vulnerável)
const query = `SELECT * FROM users WHERE id = '${id}'`;
db.all(query, [], (err, rows) => {

// DEPOIS (seguro — query parametrizada)
const query = `SELECT * FROM users WHERE id = ?`;
db.all(query, [id], (err, rows) => {
```

Após a correção, os mesmos ataques acima não retornarão dados indevidos.
