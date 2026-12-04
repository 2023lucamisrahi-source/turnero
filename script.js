
// Seleccionar elementos del HTML
const formulario = document.getElementById("formulario");
const consulta = document.getElementById("consulta");
const mensajes = document.getElementById("mensajes");

// Función para mostrar mensajes
function mostrarMensaje(texto, tipo) {
    const mensaje = document.createElement("div");

    mensaje.classList.add("mensaje", tipo);
    mensaje.textContent = texto;

    mensajes.appendChild(mensaje);

    // Mostrar siempre el último mensaje
    mensajes.scrollTop = mensajes.scrollHeight;
}

// Función para generar respuestas
function responderConsulta(texto) {

    const pregunta = texto.toLowerCase();

    if (pregunta.includes("hola")) {
        return "¡Hola! ¿Cómo podemos ayudarte hoy?";
    }

    if (pregunta.includes("turno") || pregunta.includes("cita")) {
        return "Para solicitar un turno médico, podés consultar la disponibilidad de la especialidad que necesitás. ¿Con qué especialista querés atenderte?";
    }

    if (pregunta.includes("horario") || pregunta.includes("atienden")) {
        return "Nuestros horarios de atención son de lunes a viernes de 8:00 a 18:00 horas.";
    }

    if (pregunta.includes("especialidad") || pregunta.includes("médico")) {
        return "Contamos con distintas especialidades médicas, como clínica médica, cardiología, dermatología, pediatría y traumatología.";
    }

    if (pregunta.includes("dirección") || pregunta.includes("ubicación")) {
        return "Para conocer nuestra dirección y ubicación, comunicate con el centro médico.";
    }

    if (pregunta.includes("cancelar") || pregunta.includes("cancelación")) {
        return "Para cancelar un turno, comunicate con el centro médico indicando tu nombre y la fecha del turno.";
    }

    if (pregunta.includes("dolor") || pregunta.includes("síntoma")) {
        return "Lamentamos que no te sientas bien. Para evaluar tus síntomas, te recomendamos consultar con un profesional de salud. No podemos realizar diagnósticos por este chat. Si es una emergencia, buscá atención médica inmediata.";
    }

    if (pregunta.includes("gracias")) {
        return "¡De nada! Estamos para ayudarte.";
    }

    // Respuesta predeterminada
    return "No tenemos una respuesta disponible para esa consulta. Podés preguntar sobre turnos, horarios o especialidades médicas.";
}

// Detectar cuando el usuario envía una consulta
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const texto = consulta.value.trim();

    // Evitar mensajes vacíos
    if (texto === "") {
        return;
    }

    // Mostrar consulta del usuario
    mostrarMensaje(texto, "usuario");

    // Generar y mostrar respuesta
    const respuesta = responderConsulta(texto);

    mostrarMensaje(respuesta, "asistente");

    // Limpiar el campo de escritura
    consulta.value = "";

    consulta.focus();

});
