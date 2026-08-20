const { sql, getConnection } = require("../config/db");


// GET /api/cuotas/impagas
const obtenerCuotasImpagas = async (req, res) => {
    try {
        const pool = await getConnection();

        const result = await pool
            .request()
            .execute("usp_CuotasImpagas");

        res.status(200).json(result.recordset);

    } catch (error) {
        console.error("Error al obtener cuotas impagas:", error);

        res.status(500).json({
            mensaje: "Error al obtener las cuotas impagas",
            error: error.message
        });
    }
};


// PUT /api/cuotas/:id/pago
const registrarPago = async (req, res) => {
    try {
        const id = Number(req.params.id);

        // Validar ID
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                mensaje: "El ID de la cuota no es válido"
            });
        }

        const pool = await getConnection();

        await pool
            .request()
            .input("IdCuota", sql.Int, id)
            .execute("usp_RegistrarPago");

        res.status(200).json({
            mensaje: "Pago registrado correctamente"
        });

    } catch (error) {
        console.error("Error al registrar pago:", error);

        // Cuota inexistente
        if (error.number === 50002) {
            return res.status(404).json({
                mensaje: "La cuota no existe"
            });
        }

        // Cuota ya pagada
        if (error.number === 50008) {
            return res.status(400).json({
                mensaje: "La cuota ya estaba pagada"
            });
        }

        res.status(500).json({
            mensaje: "Error interno al registrar el pago",
            error: error.message
        });
    }
};


module.exports = {
    obtenerCuotasImpagas,
    registrarPago
};