const { sql, poolPromise } = require('../config/db');

// GET /api/cuotas/impagas
const getCuotasImpagas = async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request().execute('usp_CuotasImpagas');
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT /api/cuotas/:id/pago
const registrarPago = async (req, res) => {
  const { id } = req.params;
  const idCuota = parseInt(id, 10);

  if (isNaN(idCuota)) {
    return res.status(400).json({ error: 'ID de cuota inválido' });
  }

  try {
    const pool = await poolPromise;
    await pool.request()
      .input('IdCuota', sql.Int, idCuota)
      .execute('usp_RegistrarPago');

    res.json({ mensaje: 'Pago registrado con éxito' });
  } catch (err) {
    if (err.number === 50002) {
      return res.status(404).json({ error: 'La cuota no existe' });
    }
    if (err.number === 50008) {
      return res.status(400).json({ error: 'La cuota ya se encuentra pagada' });
    }
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getCuotasImpagas,
  registrarPago
};