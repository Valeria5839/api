const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;
const DB = require('./database');
const conexion = DB.connDB;

app.use(cors());
app.use(express.json());

// --- 5 CONSULTAS TIPO GET ---
app.get('/getproductos', (req, res) => {
  conexion.query('SELECT * FROM productos', (error, rows) => {
    if (error) return res.status(500).send(error);
    res.json(rows);
  });
});

app.get('/getventas', (req, res) => {
  conexion.query('SELECT * FROM ventas', (error, rows) => {
    if (error) return res.status(500).send(error);
    res.json(rows);
  });
});

app.get('/gethistorial', (req, res) => {
  conexion.query('SELECT * FROM historial', (error, rows) => {
    if (error) return res.status(500).send(error);
    res.json(rows);
  });
});

app.get('/getalertas', (req, res) => {
  conexion.query('SELECT * FROM alertas', (error, rows) => {
    if (error) return res.status(500).send(error);
    res.json(rows);
  });
});

app.get('/getproducto', (req, res) => {
  conexion.query('SELECT * FROM productos WHERE id = ?', [req.params.id], (error, rows) => {
    if (error) return res.status(500).send(error);
    res.json(rows);
  });
});

// --- 5 CONSULTAS TIPO POST ---
app.post('/postproducto', (req, res) => {
  const { nombre, precio, stok } = req.body;
  conexion.query('INSERT INTO productos (nombre, precio, stok) VALUES (?, ?, ?)', [nombre, precio, stok], (err) => {
    if (err) return res.status(500).send(err);
    res.send('Producto agregado con éxito');
  });
});

app.post('/postventa', (req, res) => {
  const { product_id, cantidad, fecha } = req.body;
  conexion.query('INSERT INTO ventas (product_id, cantidad, fecha) VALUES (?, ?, ?)', [product_id, cantidad, fecha], (err) => {
    if (err) return res.status(500).send(err);
    res.send('Venta registrada (Stock actualizado por Trigger)');
  });
});

app.post('/postalerta', (req, res) => {
  const { product_id, mensaje, fecha } = req.body;
  conexion.query('INSERT INTO alertas (product_id, mensaje, fecha) VALUES (?, ?, ?)', [product_id, mensaje, fecha], (err) => {
    if (err) return res.status(500).send(err);
    res.send('Alerta creada manualmente');
  });
});

app.post('/posthistorial', (req, res) => {
  const { product_id, tipo, cantidad, fecha } = req.body;
  conexion.query('INSERT INTO historial (product_id, tipo, cantidad, fecha) VALUES (?, ?, ?, ?)', [product_id, tipo, cantidad, fecha], (err) => {
    if (err) return res.status(500).send(err);
    res.send('Historial actualizado');
  });
});

app.post('/postupdate-stock', (req, res) => {
  const { id, cantidad } = req.body;
  conexion.query('CALL Actualizar_stok(?, ?)', [id, cantidad], (err) => {
    if (err) return res.status(500).send(err);
    res.send('Stock actualizado vía Procedimiento Almacenado');
  });
});

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});