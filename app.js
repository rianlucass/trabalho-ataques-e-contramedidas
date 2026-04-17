const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const db = new sqlite3.Database(':memory:');

db.serialize(() => {
  db.run("CREATE TABLE users (id INTEGER, username TEXT, email TEXT)");
  db.run("INSERT INTO users VALUES (1, 'Rian Lucas', 'rian@gmail.com')");
  db.run("INSERT INTO users VALUES (2, 'Joana Leal', 'joana@outlook.com')");
  db.run("INSERT INTO users VALUES (3, 'Kailane Silva', 'kailane@acad.ifma.edu')");
});

app.use(express.static(path.join(__dirname, 'public')));

// VULNERÁVEL — SQL Injection
app.get('/user', (req, res) => {
  const id = req.query.id;
  const query = `SELECT * FROM users WHERE id = '${id}'`;

  db.all(query, [], (err, rows) => {
    if (err) {
      return res.json({ 
        error: err.message, 
        query 
      });
    }
    res.json({ rows, query });
  });
});

// SEGURO — Query parametrizada
app.get('/user/safe', (req, res) => {
  const id = req.query.id;
  const query = `SELECT * FROM users WHERE id = ?`;

  db.all(query, [id], (err, rows) => {
    if (err) {
      return res.json({ 
        error: err.message, 
        query: `${query}  [params: "${id}"]` });
    }
    res.json({ rows, query: `${query}  [params: "${id}"]` });
  });
});

app.listen(3000, () => 
    console.log("Rodando em http://localhost:3000")
);