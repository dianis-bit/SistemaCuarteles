// ==========================================
// SISTEMA DE CONTROL DE CUARTELES
// ==========================================


// ==========================================
// CARGAR ELEMENTOS DEL HTML
// ==========================================

const cuartelSelect = document.getElementById("cuartel");
const mapa = document.getElementById("mapa");


// ==========================================
// CREAR CUARTELES DEL 33 AL 75
// ==========================================

for (let i = 33; i <= 75; i++) {

    const opcion = document.createElement("option");

    opcion.value = i;
    opcion.textContent = "Cuartel " + i;

    cuartelSelect.appendChild(opcion);
}


// ==========================================
// CARGAR EL SVG
// ==========================================

fetch("overlay.svg")

    .then(response => {

        if (!response.ok) {

            throw new Error(
                "No se pudo encontrar overlay.svg. Código: " +
                response.status
            );
        }

        return response.text();
    })

    .then(svg => {

        mapa.innerHTML = svg;

        console.log("================================");
        console.log("MAPA CARGADO CORRECTAMENTE");
        console.log("================================");


        // ======================================
        // COMPROBAR CUARTELES
        // ======================================

        for (let i = 33; i <= 75; i++) {

            const cuartel =
                document.getElementById(String(i));

            if (cuartel) {

                console.log(
                    "Cuartel " + i + " encontrado"
                );

            } else {

                console.warn(
                    "Cuartel " + i + " NO encontrado"
                );
            }
        }

    })

    .catch(error => {

        console.error(
            "ERROR CARGANDO EL MAPA:",
            error
        );

        mapa.innerHTML = `

            <div class="error-mapa">

                <h3>
                    No se pudo cargar el mapa
                </h3>

                <p>
                    Verifique que el archivo
                    <strong>overlay.svg</strong>
                    esté en la misma carpeta
                    que index.html.
                </p>

            </div>

        `;
    });


// ==========================================
// MOSTRAR FECHA DENTRO DEL CUARTEL
// INFERIOR DERECHA
// ==========================================

function mostrarFechaEnCuartel(cuartel, fecha) {

    const poligono =
        document.getElementById(String(cuartel));


    if (!poligono) {

        console.error(
            "No se encontró el cuartel:",
            cuartel
        );

        return;
    }


    // ======================================
    // ELIMINAR FECHA ANTERIOR
    // ======================================

    const anterior =
        document.getElementById(
            "fecha-grupo-" + cuartel
        );

    if (anterior) {

        anterior.remove();
    }


    // ======================================
    // OBTENER POSICIÓN DEL CUARTEL
    // ======================================

    const caja = poligono.getBBox();


    // ======================================
    // CONFIGURACIÓN DE LA ETIQUETA
    // ======================================

    const anchoEtiqueta = 48;
    const altoEtiqueta = 20;

    const margen = 4;


    // ======================================
    // POSICIÓN
    // INFERIOR DERECHA
    // ======================================

    let x =
        caja.x +
        caja.width -
        anchoEtiqueta -
        margen;


    let y =
        caja.y +
        caja.height -
        altoEtiqueta -
        margen;


    // ======================================
    // EVITAR QUE SALGA DEL CUARTEL
    // ======================================

    if (x < caja.x) {

        x = caja.x + margen;
    }


    if (y < caja.y) {

        y = caja.y + margen;
    }


    // ======================================
    // CREAR GRUPO
    // ======================================

    const grupoFecha =
        document.createElementNS(
            "http://www.w3.org/2000/svg",
            "g"
        );


    grupoFecha.setAttribute(
        "id",
        "fecha-grupo-" + cuartel
    );


    grupoFecha.setAttribute(
        "pointer-events",
        "none"
    );


    // ======================================
    // RECTÁNGULO DE FONDO
    // ======================================

    const fondo =
        document.createElementNS(
            "http://www.w3.org/2000/svg",
            "rect"
        );


    fondo.setAttribute(
        "x",
        x
    );


    fondo.setAttribute(
        "y",
        y
    );


    fondo.setAttribute(
        "width",
        anchoEtiqueta
    );


    fondo.setAttribute(
        "height",
        altoEtiqueta
    );


    // Bordes redondeados

    fondo.setAttribute(
        "rx",
        "3"
    );


    fondo.setAttribute(
        "ry",
        "3"
    );


    // ======================================
    // DISEÑO DEL FONDO
    // ======================================

    fondo.setAttribute(
        "fill",
        "#ffffff"
    );


    fondo.setAttribute(
        "fill-opacity",
        "0.90"
    );


    fondo.setAttribute(
        "stroke",
        "#222222"
    );


    fondo.setAttribute(
        "stroke-width",
        "1"
    );


    // ======================================
    // CREAR TEXTO
    // ======================================

    const texto =
        document.createElementNS(
            "http://www.w3.org/2000/svg",
            "text"
        );


    // ======================================
    // POSICIÓN DEL TEXTO
    // ======================================

    texto.setAttribute(
        "x",
        x + anchoEtiqueta / 2
    );


    texto.setAttribute(
        "y",
        y + 14
    );


    texto.setAttribute(
        "text-anchor",
        "middle"
    );


    // ======================================
    // ESTILO DEL TEXTO
    // ======================================

    texto.setAttribute(
        "font-family",
        "Arial, Helvetica, sans-serif"
    );


    texto.setAttribute(
        "font-size",
        "12"
    );


    texto.setAttribute(
        "font-weight",
        "bold"
    );


    texto.setAttribute(
        "fill",
        "#111111"
    );


    // ======================================
    // FECHA DD/MM
    // ======================================

    const partes =
        fecha.split("-");


    const anio = partes[0];
    const mes = partes[1];
    const dia = partes[2];


    texto.textContent =
        `${dia}/${mes}`;


    // ======================================
    // AGREGAR ELEMENTOS
    // ======================================

    grupoFecha.appendChild(
        fondo
    );


    grupoFecha.appendChild(
        texto
    );


    // ======================================
    // AGREGAR AL MISMO GRUPO DEL CUARTEL
    // ======================================

    const grupo =
        poligono.closest("g");


    if (grupo) {

        grupo.appendChild(
            grupoFecha
        );

    } else {

        poligono.parentNode.appendChild(
            grupoFecha
        );
    }


    // ======================================
    // CONSOLA
    // ======================================

    console.log(
        "Fecha colocada en Cuartel " +
        cuartel +
        ": " +
        dia +
        "/" +
        mes
    );
}


// ==========================================
// REGISTRAR APLICACIÓN
// ==========================================

function registrarAplicacion() {


    // ======================================
    // OBTENER DATOS
    // ======================================

    const cuartel =
        document.getElementById(
            "cuartel"
        ).value;


    const restriccion =
        document.getElementById(
            "restriccion"
        ).value;


    const fecha =
        document.getElementById(
            "fecha"
        ).value;


    // ======================================
    // VALIDAR DATOS
    // ======================================

    if (
        cuartel === "" ||
        restriccion === "" ||
        fecha === ""
    ) {

        alert(
            "Complete todos los campos."
        );

        return;
    }


    // ======================================
    // BUSCAR CUARTEL
    // ======================================

    const elemento =
        document.getElementById(
            String(cuartel)
        );


    if (!elemento) {

        alert(
            "No se encontró el Cuartel " +
            cuartel +
            " dentro del mapa."
        );

        console.error(
            "No existe el elemento con ID:",
            cuartel
        );

        return;
    }


    // ======================================
    // DETERMINAR COLOR
    // ======================================

    let color = "";
    let textoRestriccion = "";


    switch (restriccion) {


        // ==================================
        // 48 HORAS
        // ==================================

        case "48":

            color = "#9a0505";

            textoRestriccion =
                "48 HORAS";

            break;


        // ==================================
        // 24 HORAS
        // ==================================

        case "24":

            color = "#ff0400";

            textoRestriccion =
                "24 HORAS";

            break;


        // ==================================
        // 12 HORAS
        // ==================================

        case "12":

            color = "#ff9500";

            textoRestriccion =
                "12 HORAS";

            break;


        // ==================================
        // 6 HORAS
        // ==================================

        case "6":

            color = "#f6fa05";

            textoRestriccion =
                "6 HORAS";

            break;


        // ==================================
        // SIN RESTRICCIÓN
        // ==================================

        case "0":

            color = "#22ca28";

            textoRestriccion =
                "SIN RESTRICCIÓN";

            break;


        // ==================================
        // ERROR
        // ==================================

        default:

            alert(
                "Restricción no válida."
            );

            return;
    }


    // ======================================
    // PINTAR CUARTEL
    // ======================================

    elemento.style.fill =
        color;


    elemento.setAttribute(
        "fill",
        color
    );


    // ======================================
    // MOSTRAR FECHA
    // ======================================

    mostrarFechaEnCuartel(
        cuartel,
        fecha
    );


    // ======================================
    // GUARDAR EN TABLA
    // ======================================

    const tabla =
        document.querySelector(
            "#tablaRegistros tbody"
        );


    if (tabla) {

        const fila =
            document.createElement("tr");


        fila.innerHTML = `

            <td>
                Cuartel ${cuartel}
            </td>

            <td>
                ${textoRestriccion}
            </td>

            <td>
                ${fecha}
            </td>

        `;


        tabla.appendChild(
            fila
        );
    }


    // ======================================
    // MENSAJE DE CONFIRMACIÓN
    // ======================================

    console.log(
        "================================"
    );

    console.log(
        "APLICACIÓN REGISTRADA"
    );

    console.log(
        "Cuartel:",
        cuartel
    );

    console.log(
        "Restricción:",
        textoRestriccion
    );

    console.log(
        "Fecha:",
        fecha
    );

    console.log(
        "Color:",
        color
    );

    console.log(
        "================================"
    );


    // ======================================
    // LIMPIAR FORMULARIO
    // ======================================

    document.getElementById(
        "cuartel"
    ).value = "";


    document.getElementById(
        "restriccion"
    ).value = "";


    //document.getElementById(
    //    "fecha"
    // ).value = "";
}