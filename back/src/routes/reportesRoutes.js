const express = require("express");

const router = express.Router();

const {
    obtenerResumen,
    obtenerSociosPorActividad,
    obtenerRecaudacion,
    obtenerDeudores,
    obtenerRecaudacionPorActividad
} = require("../controllers/reportesController");


// GET /api/reportes/resumen
router.get("/resumen", obtenerResumen);

// GET /api/reportes/socios-por-actividad
router.get("/socios-por-actividad", obtenerSociosPorActividad);

// GET /api/reportes/recaudacion
router.get("/recaudacion", obtenerRecaudacion);

// GET /api/reportes/deudores
router.get("/deudores", obtenerDeudores);

// GET /api/reportes/recaudacion-por-actividad
router.get("/recaudacion-por-actividad", obtenerRecaudacionPorActividad);


module.exports = router;