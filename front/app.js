// ============================================================
// Front - Club Atlético Villa del Rosario (Clase 04)
// Un panel de gestión: todos los números vienen YA CALCULADOS
// por la base (GROUP BY, SUM, COUNT, AVG, MAX).
// El front solo los muestra.
// ============================================================

const API_URL = "http://localhost:3000/api";

// ------------------------------------------------------------
// Elementos del DOM
// ------------------------------------------------------------

const kpiSocios =
    document.querySelector("#kpiSocios");

const kpiRecaudado =
    document.querySelector("#kpiRecaudado");

const kpiDeuda =
    document.querySelector("#kpiDeuda");

const kpiImpagas =
    document.querySelector("#kpiImpagas");

// Nuevos KPIs
const kpiDeudaPromedio =
    document.querySelector("#kpiDeudaPromedio");

const kpiCuotaCara =
    document.querySelector("#kpiCuotaCara");

const kpiActividadCara =
    document.querySelector("#kpiActividadCara");

// Tablas
const cuerpoActividades =
    document.querySelector("#tablaActividades tbody");

const cuerpoRecaudacion =
    document.querySelector("#tablaRecaudacion tbody");

const cuerpoDeudores =
    document.querySelector("#tablaDeudores tbody");

// Recaudación por actividad
const cuerpoRecaudacionActividad =
    document.querySelector("#tablaRecaudacionActividad tbody");

// Cuotas impagas
const listadoImpagas =
    document.querySelector("#listadoImpagas");

const mensaje =
    document.querySelector("#mensaje");

// Filtro por período (Desde / Hasta)
const desde =
    document.querySelector("#desde");

const hasta =
    document.querySelector("#hasta");

const btnFiltrar =
    document.querySelector("#btnFiltrar");

const btnMostrarTodo =
    document.querySelector("#btnMostrarTodo");


// ------------------------------------------------------------
// Formateador de pesos argentinos
// ------------------------------------------------------------

const formatoPrecio = new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
});


// ------------------------------------------------------------
// Resumen general
// ------------------------------------------------------------

async function cargarResumen() {

    try {

        const respuesta = await fetch(
            `${API_URL}/reportes/resumen`
        );

        if (!respuesta.ok) {
            throw new Error("Error al obtener el resumen");
        }

        const resumen = await respuesta.json();

        kpiSocios.textContent =
            resumen.totalSocios;

        kpiRecaudado.textContent =
            formatoPrecio.format(
                resumen.recaudadoTotal
            );

        kpiDeuda.textContent =
            formatoPrecio.format(
                resumen.deudaTotal
            );

        kpiImpagas.textContent =
            resumen.cuotasImpagas;


        // ----------------------------------------------------
        // Deuda promedio por deudor
        // ----------------------------------------------------

        kpiDeudaPromedio.textContent =
            formatoPrecio.format(
                resumen.deudaPromedioDeudor || 0
            );


        // ----------------------------------------------------
        // Cuota más cara
        // ----------------------------------------------------

        kpiCuotaCara.textContent =
            formatoPrecio.format(
                resumen.cuotaMasCara || 0
            );


        // Actividad de la cuota más cara
        kpiActividadCara.textContent =
            `Cuota más cara: ${
                resumen.actividadCuotaMasCara || "-"
            }`;


    } catch (error) {

        mostrarMensaje(
            "No se pudo conectar con la API.",
            "error"
        );

        console.error(error);
    }
}


// ------------------------------------------------------------
// Reporte: socios por actividad
// ------------------------------------------------------------

async function cargarSociosPorActividad() {

    try {

        const respuesta = await fetch(
            `${API_URL}/reportes/socios-por-actividad`
        );

        if (!respuesta.ok) {
            throw new Error(
                "Error al obtener socios por actividad"
            );
        }

        const filas = await respuesta.json();

        cuerpoActividades.innerHTML = "";

        filas.forEach(fila => {

            cuerpoActividades.innerHTML += `
                <tr>
                    <td>
                        ${fila.actividad}
                    </td>

                    <td class="cuota">
                        ${formatoPrecio.format(
                            fila.cuotaMensual
                        )}
                    </td>

                    <td class="socios">
                        ${fila.cantidadSocios}
                    </td>
                </tr>
            `;
        });

    } catch (error) {

        console.error(error);
    }
}


// ------------------------------------------------------------
// Reporte: recaudación por mes
//
// Permite:
// /api/reportes/recaudacion
//
// o con rango de fechas:
//
// /api/reportes/recaudacion?desde=2026-05&hasta=2026-08
// ------------------------------------------------------------

async function cargarRecaudacion(periodoDesde = null, periodoHasta = null) {

    try {

        let url =
            `${API_URL}/reportes/recaudacion`;

        const parametros = [];

        // Si hay un período "desde" seleccionado

        if (periodoDesde) {

            parametros.push(
                `desde=${encodeURIComponent(periodoDesde)}`
            );
        }

        // Si hay un período "hasta" seleccionado

        if (periodoHasta) {

            parametros.push(
                `hasta=${encodeURIComponent(periodoHasta)}`
            );
        }

        if (parametros.length > 0) {

            url += `?${parametros.join("&")}`;
        }


        const respuesta =
            await fetch(url);


        if (!respuesta.ok) {

            throw new Error(
                "Error al obtener la recaudación"
            );
        }


        const filas =
            await respuesta.json();


        cuerpoRecaudacion.innerHTML = "";


        // Si no hay resultados

        if (filas.length === 0) {

            mostrarMensaje(
                "No se encontraron movimientos para el período seleccionado.",
                "error"
            );

            cuerpoRecaudacion.innerHTML = `
                <tr>
                    <td
                        colspan="3"
                        class="sin-resultados"
                    >
                        No hay datos para el período seleccionado.
                    </td>
                </tr>
            `;

            return;
        }


        // Si hay resultados, limpiamos cualquier mensaje de error previo

        mostrarMensaje("", "");


        // Mostrar resultados

        filas.forEach(fila => {

            cuerpoRecaudacion.innerHTML += `
                <tr>

                    <td>
                        ${fila.periodo}
                    </td>

                    <td class="recaudado">
                        ${formatoPrecio.format(
                            fila.recaudado
                        )}
                    </td>

                    <td class="${
                        fila.pendiente > 0
                            ? "rojo pendiente"
                            : "pendiente"
                    }">
                        ${formatoPrecio.format(
                            fila.pendiente
                        )}
                    </td>

                </tr>
            `;
        });


    } catch (error) {

        console.error(
            "Error al cargar recaudación:",
            error
        );
    }
}


// ------------------------------------------------------------
// Validación de formato AAAA-MM
// ------------------------------------------------------------

const formatoValido =
    /^\d{4}-(0[1-9]|1[0-2])$/;


// ------------------------------------------------------------
// FILTRAR POR PERÍODO (Desde / Hasta)
// ------------------------------------------------------------

btnFiltrar.addEventListener(
    "click",
    () => {

        const valorDesde =
            desde.value.trim();

        const valorHasta =
            hasta.value.trim();


        // Si cargaron "desde", tiene que tener formato válido

        if (valorDesde && !formatoValido.test(valorDesde)) {

            mostrarMensaje(
                "El campo 'Desde' debe tener el formato AAAA-MM.",
                "error"
            );

            desde.focus();

            return;
        }


        // Si cargaron "hasta", tiene que tener formato válido

        if (valorHasta && !formatoValido.test(valorHasta)) {

            mostrarMensaje(
                "El campo 'Hasta' debe tener el formato AAAA-MM.",
                "error"
            );

            hasta.focus();

            return;
        }


        // "Hasta" no puede ser anterior a "Desde"

        if (valorDesde && valorHasta && valorHasta < valorDesde) {

            mostrarMensaje(
                "El período 'Hasta' no puede ser anterior a 'Desde'.",
                "error"
            );

            hasta.focus();

            return;
        }


        // Si pasó todas las validaciones, limpiamos cualquier mensaje previo

        mostrarMensaje("", "");

        cargarRecaudacion(
            valorDesde || null,
            valorHasta || null
        );
    }
);


// ------------------------------------------------------------
// MOSTRAR TODO
// ------------------------------------------------------------

btnMostrarTodo.addEventListener(
    "click",
    () => {

        desde.value = "";
        hasta.value = "";

        mostrarMensaje("", "");

        cargarRecaudacion();
    }
);


// ------------------------------------------------------------
// Permitir presionar ENTER en cualquiera de los dos campos
// ------------------------------------------------------------

desde.addEventListener(
    "keydown",
    evento => {

        if (evento.key === "Enter") {

            btnFiltrar.click();
        }
    }
);

hasta.addEventListener(
    "keydown",
    evento => {

        if (evento.key === "Enter") {

            btnFiltrar.click();
        }
    }
);


// ------------------------------------------------------------
// Reporte: recaudación por actividad
// ------------------------------------------------------------

async function cargarRecaudacionPorActividad() {

    try {

        const respuesta = await fetch(
            `${API_URL}/reportes/recaudacion-por-actividad`
        );

        if (!respuesta.ok) {

            throw new Error(
                "Error al obtener la recaudación por actividad"
            );
        }

        const filas =
            await respuesta.json();


        cuerpoRecaudacionActividad.innerHTML =
            "";


        filas.forEach(fila => {

            cuerpoRecaudacionActividad.innerHTML += `
                <tr>

                    <td>
                        ${fila.Actividad}
                    </td>

                    <td class="recaudacion-actividad">
                        ${formatoPrecio.format(
                            fila.Recaudado
                        )}
                    </td>

                </tr>
            `;
        });


    } catch (error) {

        console.error(
            "Error al cargar recaudación por actividad:",
            error
        );
    }
}


// ------------------------------------------------------------
// Reporte: deudores crónicos
// HAVING COUNT(*) >= 2
// ------------------------------------------------------------

async function cargarDeudores() {

    try {

        const respuesta = await fetch(
            `${API_URL}/reportes/deudores`
        );


        if (!respuesta.ok) {

            throw new Error(
                "Error al obtener los deudores"
            );
        }


        const filas =
            await respuesta.json();


        cuerpoDeudores.innerHTML =
            "";


        if (filas.length === 0) {

            cuerpoDeudores.innerHTML = `
                <tr>

                    <td
                        colspan="4"
                        class="sin-resultados"
                    >
                        Sin deudores crónicos 🎉
                    </td>

                </tr>
            `;

            return;
        }


        filas.forEach(fila => {

            cuerpoDeudores.innerHTML += `
                <tr>

                    <td>
                        ${fila.socio}
                    </td>

                    <td>
                        ${fila.actividad}
                    </td>

                    <td class="impagas">
                        ${fila.cuotasImpagas}
                    </td>

                    <td class="deuda rojo">
                        ${formatoPrecio.format(
                            fila.deudaTotal
                        )}
                    </td>

                </tr>
            `;
        });


    } catch (error) {

        console.error(error);
    }
}


// ------------------------------------------------------------
// Cuotas impagas
// ------------------------------------------------------------

async function cargarImpagas() {

    try {

        const respuesta = await fetch(
            `${API_URL}/cuotas/impagas`
        );


        if (!respuesta.ok) {

            throw new Error(
                "Error al obtener cuotas impagas"
            );
        }


        const cuotas =
            await respuesta.json();


        listadoImpagas.innerHTML =
            "";


        if (cuotas.length === 0) {

            listadoImpagas.innerHTML = `
                <p class="sin-resultados">
                    No hay cuotas impagas.
                    ¡El club está al día!
                </p>
            `;

            return;
        }


        cuotas.forEach(cuota => {

            listadoImpagas.innerHTML += `
                <div class="tarjeta">

                    <h3>
                        ${cuota.socio}
                    </h3>

                    <p>
                        <strong>Actividad:</strong>
                        ${cuota.actividad}
                    </p>

                    <p>
                        <strong>Período:</strong>
                        ${cuota.periodo}
                    </p>

                    <p>
                        <strong>Importe:</strong>
                        ${formatoPrecio.format(
                            cuota.importe
                        )}
                    </p>

                    <button
                        data-id="${cuota.idCuota}"
                    >
                        Registrar pago
                    </button>

                </div>
            `;
        });


    } catch (error) {

        mostrarMensaje(
            "No se pudo conectar con la API.",
            "error"
        );

        console.error(error);
    }
}


// ------------------------------------------------------------
// PUT: registrar el pago
// ------------------------------------------------------------

async function registrarPago(idCuota) {

    try {

        const respuesta = await fetch(
            `${API_URL}/cuotas/${idCuota}/pago`,
            {
                method: "PUT"
            }
        );


        const data =
            await respuesta.json();


        if (!respuesta.ok) {

            throw new Error(
                data.mensaje ||
                "No se pudo registrar el pago"
            );
        }


        mostrarMensaje(
            "Pago registrado correctamente.",
            "ok"
        );


        cargarTodo();


    } catch (error) {

        mostrarMensaje(
            `Error: ${error.message}`,
            "error"
        );

        console.error(error);
    }
}


// ------------------------------------------------------------
// Delegación de eventos
// ------------------------------------------------------------

listadoImpagas.addEventListener(
    "click",
    evento => {

        const boton =
            evento.target.closest(
                "button[data-id]"
            );


        if (!boton) return;


        registrarPago(
            Number(boton.dataset.id)
        );
    }
);


// ------------------------------------------------------------
// Mensajes
// ------------------------------------------------------------

function mostrarMensaje(
    texto,
    tipo
) {

    mensaje.textContent =
        texto;

    mensaje.className =
        `mensaje ${tipo}`;
}


// ------------------------------------------------------------
// Cargar todo el panel
// ------------------------------------------------------------

function cargarTodo() {

    cargarResumen();

    cargarSociosPorActividad();

    cargarRecaudacion();

    cargarRecaudacionPorActividad();

    cargarDeudores();

    cargarImpagas();
}


// ------------------------------------------------------------
// Inicialización
// ------------------------------------------------------------

cargarTodo();