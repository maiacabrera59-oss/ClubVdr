const express = require('express');
const router = express.Router();
const {
  getCuotasImpagas,
  registrarPago
} = require('../controllers/cuotasController');

router.get('/impagas', getCuotasImpagas);
router.put('/:id/pago', registrarPago);

module.exports = router;