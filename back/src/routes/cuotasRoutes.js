const express = require("express");

const router = express.Router();

const {
    obtenerCuotasImpagas,
    registrarPago
} = require("../controllers/cuotasController");


// GET /api/cuotas/impagas
router.get("/impagas", obtenerCuotasImpagas);


// PUT /api/cuotas/:id/pago
router.put("/:id/pago", registrarPago);


module.exports = router;