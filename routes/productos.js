const express = require('express');
const router = express.Router();
const productosController= require('../controller/productosController')

// Importación de modulo db 
// const db = require('../db/database');

router.get('/', productosController.getAllProductos);

router.get('/:id', (req,res)=>{
    res.send('Detalles del producto con ID: ' + req.params.id);
});

module.exports = router;