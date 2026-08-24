
const sql = require("mssql");
const { getConnection } = require("../config/db");

// GET /api/reportes/resumen
const obtenerResumen = async (req, res) => {
    try {
        const pool = await getConnection();

        const result = await pool
            .request()
            .execute("usp_ResumenGeneral");

        res.status(200).json(result.recordset[0]);

    } catch (error) {
        console.error("Error al obtener resumen:", error);

        res.status(500).json({
            mensaje: "Error al obtener el resumen general",
            error: error.message
        });
    }
};


// GET /api/reportes/socios-por-actividad
const obtenerSociosPorActividad = async (req, res) => {
    try {
        const pool = await getConnection();

        const result = await pool
            .request()
            .execute("usp_SociosPorActividad");

        res.status(200).json(result.recordset);

    } catch (error) {
        console.error("Error al obtener socios por actividad:", error);

        res.status(500).json({
            mensaje: "Error al obtener socios por actividad",
            error: error.message
        });
    }
};


// GET /api/reportes/recaudacion
const obtenerRecaudacion = async (req, res) => {
    try {
        const pool = await getConnection();

        const desde = req.query.desde || null;

        const request = pool.request();

        if (desde) {
            request.input("Desde", sql.Char(7), desde);
        } else {
            request.input("Desde", sql.Char(7), null);
        }

        const result = await request
            .execute("usp_RecaudacionPorMes");

        res.status(200).json(result.recordset);

    } catch (error) {
        console.error("Error al obtener recaudación:", error);

        res.status(500).json({
            mensaje: "Error al obtener la recaudación",
            error: error.message
        });
    }
};


// GET /api/reportes/deudores
const obtenerDeudores = async (req, res) => {
    try {
        const pool = await getConnection();

        const result = await pool
            .request()
            .execute("usp_Deudores");

        res.status(200).json(result.recordset);

    } catch (error) {
        console.error("Error al obtener deudores:", error);

        res.status(500).json({
            mensaje: "Error al obtener los deudores",
            error: error.message
        });
    }
};


// GET /api/reportes/recaudacion-por-actividad
const obtenerRecaudacionPorActividad = async (req, res) => {
    try {
        const pool = await getConnection();

        const result = await pool
            .request()
            .execute("usp_RecaudacionPorActividad");

        res.status(200).json(result.recordset);

    } catch (error) {
        console.error(
            "Error al obtener recaudación por actividad:",
            error
        );

        res.status(500).json({
            mensaje: "Error al obtener la recaudación por actividad",
            error: error.message
        });
    }
};


module.exports = {
    obtenerResumen,
    obtenerSociosPorActividad,
    obtenerRecaudacion,
    obtenerDeudores,
    obtenerRecaudacionPorActividad
};

