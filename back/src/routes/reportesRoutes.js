const express = require("express");

const router = express.Router();

const {
    obtenerResumen,
    obtenerSociosPorActividad,
    obtenerRecaudacion,
    obtenerDeudores
} = require("../controllers/reportesController");


// GET /api/reportes/resumen
router.get("/resumen", obtenerResumen);

// GET /api/reportes/socios-por-actividad
router.get("/socios-por-actividad", obtenerSociosPorActividad);

// GET /api/reportes/recaudacion
router.get("/recaudacion", obtenerRecaudacion);

// GET /api/reportes/deudores
router.get("/deudores", obtenerDeudores);


module.exports = router;