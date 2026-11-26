// ==========================================
// TUS PREGUNTAS
// ==========================================
//
// correcta: número de la respuesta correcta.
// 0 = primera respuesta
// 1 = segunda
// 2 = tercera
// 3 = cuarta
//


const preguntas = [
    {
        pregunta: "La estrategia de diferenciación es especialmente recomendable cuando:",

        respuestas: [
            "El producto está estandarizado y es ofrecido por múltiples oferentes.",
            "La competencia de precios es intensa en la industria, siendo un factor clave de éxito.",
            "La sensibilidad de los clientes al precio del producto es reducida.",
            "Existen muchos competidores que eligen la misma forma de diferenciación."
        ],

        correcta: 2
    },

    {
        pregunta: "En el contexto de la obtención de ventajas competitivas, la eficiencia, calidad, innovación y capacidad de satisfacción al cliente son:",

        respuestas: [
            "Condiciones para la obtención de una ventaja competitiva basada en factores externos.",
            "Condiciones para la obtención de una ventaja competitiva basada en factores internos.",
            "Condiciones para el mantenimiento de una ventaja competitiva basada en factores tanto internos como externos.",
            "Condiciones para la obtención de una ventaja competitiva basada en factores tanto internos como externos."
        ],

        correcta: 1
    },

    {
        pregunta: "La dificultad para mantener una ventaja competitiva en diferenciación a lo largo del tiempo es mayor cuando:",

        respuestas: [
            "La empresa poseedora de la ventaja tiene un alto nivel de creatividad que le permite desarrollar sucesivas diferenciaciones por delante de sus competidores.",
            "Los competidores no pueden acceder a una localización única que constituye una importante fuente de diferenciación para la empresa poseedora de la ventaja.",
            "Los competidores no pueden sustituir fácilmente la fuente de diferenciación en la que se apoya la empresa que goza de la ventaja por otras fuentes de diferenciación con resultados similares.",
            "La diferenciación de la empresa que goza de la ventaja está basada en combinaciones simples de recursos y capacidades fácilmente imitables."
        ],

        correcta: 3
    },

    {
        pregunta: "Algunas fuentes para obtener una ventaja competitiva en costes vienen dadas por:",

        respuestas: [
            "La variedad de gustos y necesidades de los clientes.",
            "El desarrollo o adopción de una nueva tecnología de proceso.",
            "La percepción y valoración del producto por los clientes.",
            "Los complementos al producto (red de ventas, servicios post-venta, etc...)."
        ],

        correcta: 1
    },

    {
        pregunta: "La estrategia de liderazgo en costes es especialmente recomendable cuando:",

        respuestas: [
            "La competencia de precios es intensa en la industria, siendo un factor clave de éxito.",
            "Existen muchas formas de diferenciar el producto que son valoradas por los clientes.",
            "La competencia entre las empresas se establece en variables distintas del precio del producto.",
            "La sensibilidad de los clientes al precio del producto es reducida."
        ],

        correcta: 0
    },

    {
        pregunta: "La estrategia de diferenciación es especialmente recomendable cuando:",

        respuestas: [
            "Los clientes otorgan una especial importancia a aspectos como la calidad.",
            "Las características distintivas del producto son fáciles de imitar.",
            "El producto se obtiene a partir de una técnica específica estandarizada.",
            "El producto es técnicamente simple."
        ],

        correcta: 0
    },

    {
        pregunta: "Algunos de los riesgos a los que está sometida la estrategia de diferenciación vienen dados por:",

        respuestas: [
            "La rigidez derivada de una utilización desmesurada del efecto experiencia, que puede imponer una estandarización de productos excesiva.",
            "Una eventual inflación de costes puede provocar que la empresa no pueda mantener un diferencial de precios suficientemente atractivo para hacer frente a los productos diferenciados.",
            "La necesidad de una atención constante a los costes, no sólo a los costes superfluos (x-ineficiencia) sino también al resto de fuentes de coste.",
            "Ninguna de las respuestas a esta pregunta es correcta."
        ],

        correcta: 3
    },

    {
        pregunta: "La estrategia de liderazgo en costes es especialmente recomendable cuando:",

        respuestas: [
            "El producto es técnicamente complejo.",
            "El producto se obtiene a partir de una técnica específica estandarizada.",
            "Los clientes utilizan el producto para diferenciarse socialmente.",
            "Los clientes otorgan una especial importancia a aspectos como la calidad."
        ],

        correcta: 1
    },

    {
        pregunta: "Para que una característica empresarial pueda ser considerada como una ventaja competitiva debe reunir los siguientes requisitos:",

        respuestas: [
            "Ser sustancial para suponer una diferencia real.",
            "Todas las respuestas a esta pregunta son correctas.",
            "Estar relacionada con un factor clave de éxito en el mercado.",
            "Ser sostenible frente al entorno y las acciones de los competidores."
        ],

        correcta: 1
    },

    {
        pregunta: "Algunas fuentes para obtener una ventaja competitiva en diferenciación vienen dadas por:",

        respuestas: [
            "La eliminación de la laxitud organizativa o X-ineficiencia.",
            "El establecimiento de rígidos controles de costes.",
            "El ajuste de la capacidad productiva de forma rápida a la demanda para controlar el efecto de los costes fijos.",
            "El prestigio o la reputación de la empresa."
        ],

        correcta: 3
    }
];



// ==========================================
// VARIABLES
// ==========================================

let modoActual = "";

let preguntaActual = 0;

let respuestasUsuario = [];

let preguntaRespondida = false;


// ==========================================
// INICIAR TEST
// ==========================================

function iniciarTest(modo) {

    modoActual = modo;

    preguntaActual = 0;

    preguntaRespondida = false;

    respuestasUsuario = new Array(preguntas.length).fill(null);


    cambiarPantalla("test");


    const nombres = {

        normal: "Modo normal",

        examen: "Modo examen",

        estudio: "Modo estudio"

    };


    document.getElementById("nombreModo").textContent =
        nombres[modo];


    mostrarPregunta();

}


// ==========================================
// MOSTRAR PREGUNTA
// ==========================================

function mostrarPregunta() {

    const pregunta = preguntas[preguntaActual];


    preguntaRespondida =
        respuestasUsuario[preguntaActual] !== null;


    // Número

    document.getElementById("numeroPregunta").textContent =
        `Pregunta ${preguntaActual + 1}`;


    document.getElementById("contador").textContent =
        `Pregunta ${preguntaActual + 1} de ${preguntas.length}`;


    // Texto

    document.getElementById("preguntaTexto").textContent =
        pregunta.pregunta;


    // Progreso

    const progreso =
        ((preguntaActual + 1) / preguntas.length) * 100;


    document.getElementById("barraProgreso").style.width =
        progreso + "%";


    // Limpiar

    const contenedor =
        document.getElementById("respuestas");


    contenedor.innerHTML = "";


    const feedback =
        document.getElementById("feedback");


    feedback.className = "feedback oculto";

    feedback.innerHTML = "";


    const estudio =
        document.getElementById("respuestaEstudio");


    estudio.className =
        "respuesta-estudio oculto";


    // Crear respuestas

    const letras = ["A", "B", "C", "D", "E", "F"];


    pregunta.respuestas.forEach((respuesta, indice) => {

        const boton =
            document.createElement("button");


        boton.className = "respuesta";


        boton.innerHTML = `

            <span class="letra">
                ${letras[indice]}
            </span>

            <span>
                ${respuesta}
            </span>

        `;


        // MODO ESTUDIO

        if (modoActual === "estudio") {

            if (indice === pregunta.correcta) {

                boton.classList.add("correcta");

            }

            boton.disabled = true;

        }

        else {

            boton.onclick =
                () => seleccionarRespuesta(indice);

        }


        // Si ya había respuesta

        if (
            respuestasUsuario[preguntaActual] === indice
        ) {

            boton.classList.add("seleccionada");

        }


        contenedor.appendChild(boton);

    });


    // Modo estudio

    if (modoActual === "estudio") {

        estudio.classList.remove("oculto");


        estudio.innerHTML = `

            <span>Respuesta correcta</span>

            <strong>
                ${pregunta.respuestas[pregunta.correcta]}
            </strong>

        `;

    }


    // Modo normal ya contestado

    if (
        modoActual === "normal" &&
        preguntaRespondida
    ) {

        mostrarCorreccion();

    }


    actualizarBotones();

    actualizarPuntuacion();

}


// ==========================================
// SELECCIONAR RESPUESTA
// ==========================================

function seleccionarRespuesta(indice) {

    // En modo normal no dejamos modificar
    // después de comprobar.

    if (
        modoActual === "normal" &&
        preguntaRespondida
    ) {

        return;

    }


    respuestasUsuario[preguntaActual] = indice;


    preguntaRespondida = true;


    // EXAMEN

    if (modoActual === "examen") {

        mostrarPregunta();

        return;

    }


    // NORMAL

    mostrarCorreccion();

    actualizarPuntuacion();
    actualizarBotones();

}


// ==========================================
// CORRECCIÓN MODO NORMAL
// ==========================================

function mostrarCorreccion() {

    const pregunta =
        preguntas[preguntaActual];


    const usuario =
        respuestasUsuario[preguntaActual];


    const botones =
        document.querySelectorAll(".respuesta");


    botones.forEach((boton, indice) => {

        boton.disabled = true;


        if (indice === pregunta.correcta) {

            boton.classList.add("correcta");

        }


        if (
            indice === usuario &&
            usuario !== pregunta.correcta
        ) {

            boton.classList.add("incorrecta");

        }

    });


    const feedback =
        document.getElementById("feedback");


    feedback.classList.remove("oculto");


    if (usuario === pregunta.correcta) {

        feedback.classList.add("correcto");


        feedback.innerHTML = `
            <strong>✓ ¡Correcto!</strong>
            <br>
            Has elegido la respuesta correcta.
        `;

    }

    else {

        feedback.classList.add("incorrecto");


        feedback.innerHTML = `

            <strong>✕ Respuesta incorrecta</strong>

            <br>

            La respuesta correcta es:

            <strong>
                ${pregunta.respuestas[pregunta.correcta]}
            </strong>

        `;

    }

}


// ==========================================
// SIGUIENTE
// ==========================================

function siguientePregunta() {

    // Normal: debe responder

    if (
        modoActual === "normal" &&
        respuestasUsuario[preguntaActual] === null
    ) {

        return;

    }


    if (
        preguntaActual <
        preguntas.length - 1
    ) {

        preguntaActual++;

        mostrarPregunta();

    }

    else {

        finalizarTest();

    }

}


// ==========================================
// ANTERIOR
// ==========================================

function anteriorPregunta() {

    if (preguntaActual > 0) {

        preguntaActual--;

        mostrarPregunta();

    }

}


// ==========================================
// BOTONES
// ==========================================

function actualizarBotones() {

    const anterior =
        document.getElementById("btnAnterior");


    const siguiente =
        document.getElementById("btnSiguiente");


    anterior.disabled =
        preguntaActual === 0;


    if (
        preguntaActual ===
        preguntas.length - 1
    ) {

        siguiente.textContent =
            modoActual === "estudio"
                ? "Terminar"
                : "Finalizar test";

    }

    else {

        siguiente.textContent =
            "Siguiente →";

    }


    // Normal obliga a contestar

    if (modoActual === "normal") {

        siguiente.disabled =
            respuestasUsuario[preguntaActual] === null;

    }

    else {

        siguiente.disabled = false;

    }

}


// ==========================================
// PUNTUACIÓN EN DIRECTO
// ==========================================

function actualizarPuntuacion() {

    const elemento =
        document.getElementById("puntuacion");


    if (modoActual !== "normal") {

        elemento.textContent = "";

        return;

    }


    const aciertos =
        calcularAciertos();


    elemento.textContent =
        `${aciertos} aciertos`;

}


// ==========================================
// FINALIZAR
// ==========================================

function finalizarTest() {

    if (modoActual === "estudio") {

        volverInicio();

        return;

    }


    const aciertos =
        calcularAciertos();


    const fallos =
        preguntas.length - aciertos;


    const porcentaje =
        Math.round(
            (aciertos / preguntas.length) * 100
        );


    const nota =
        (
            (aciertos / preguntas.length) * 10
        ).toFixed(1);


    document.getElementById("nota").textContent =
        nota;


    document.getElementById("totalAciertos").textContent =
        aciertos;


    document.getElementById("totalFallos").textContent =
        fallos;


    document.getElementById("porcentaje").textContent =
        porcentaje + "%";


    cambiarPantalla("resultado");

}


// ==========================================
// CALCULAR ACIERTOS
// ==========================================

function calcularAciertos() {

    let aciertos = 0;


    preguntas.forEach((pregunta, indice) => {

        if (
            respuestasUsuario[indice] ===
            pregunta.correcta
        ) {

            aciertos++;

        }

    });


    return aciertos;

}


// ==========================================
// REVISIÓN FINAL
// ==========================================

function mostrarRevision() {

    const contenedor =
        document.getElementById("listaRevision");


    contenedor.innerHTML = "";


    preguntas.forEach((pregunta, indice) => {

        const usuario =
            respuestasUsuario[indice];


        const acertada =
            usuario === pregunta.correcta;


        const tarjeta =
            document.createElement("div");


        tarjeta.className =
            "revision-item";


        let respuestaUsuario;


        if (usuario === null) {

            respuestaUsuario =
                "Sin responder";

        }

        else {

            respuestaUsuario =
                pregunta.respuestas[usuario];

        }


        tarjeta.innerHTML = `

            <h3>
                ${indice + 1}.
                ${pregunta.pregunta}
            </h3>


            <div class="
                revision-respuesta
                ${acertada ? "correcta" : "incorrecta"}
            ">

                <strong>
                    Tu respuesta:
                </strong>

                ${respuestaUsuario}

            </div>


            ${
                !acertada

                ?

                `

                <div class="
                    revision-respuesta
                    correcta
                ">

                    <strong>
                        Respuesta correcta:
                    </strong>

                    ${pregunta.respuestas[pregunta.correcta]}

                </div>

                `

                :

                ""
            }

        `;


        contenedor.appendChild(tarjeta);

    });


    cambiarPantalla("revision");

}


// ==========================================
// CAMBIAR PANTALLA
// ==========================================

function cambiarPantalla(id) {

    document
        .querySelectorAll(".pantalla")
        .forEach(pantalla => {

            pantalla.classList.remove("activa");

        });


    document
        .getElementById(id)
        .classList.add("activa");


    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


// ==========================================
// VOLVER AL INICIO
// ==========================================

function volverInicio() {

    modoActual = "";

    preguntaActual = 0;

    respuestasUsuario = [];

    cambiarPantalla("inicio");

}