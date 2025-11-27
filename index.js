const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const productosRouter = require('./routes/productos.js');
const db = new sqlite3.Database('./database.sqlite');

const app = express();


app.use('/api/productos', productosRouter);

const port = 3000;

app.get('/', (req, res) => {
  db.serialize(() => {
    db.all('SELECT * FROM products', [], (err, rows) => {
      if (err) {
        res.status(500).send(err.message);
      } else {
        res.json(rows);
      }
    });
  });
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
