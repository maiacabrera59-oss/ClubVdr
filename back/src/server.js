// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');


const cuotasRoutes = require('./routes/cuotasRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));


app.use('/api/cuotas', cuotasRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});