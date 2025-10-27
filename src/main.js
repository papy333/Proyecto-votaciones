// Objeto que almacena el conteo de votos para cada candidato
const votos = {
  "Cubo": 0,
  "BMO": 0,
  "Infiltrado": 0,
};

// Objeto para almacenar los documentos que ya votaron
const votosRealizados = new Set();

// Selección de elementos del DOM
const botones = document.querySelectorAll(".btn-votar");
const listaResultados = document.getElementById("lista-resultados");

// Función para validar el documento de identidad
function validarDocumento(tipoDoc, numeroDoc) {
  // Validar que el número tenga la longitud correcta según el tipo
  if (tipoDoc === "TI" && numeroDoc.length !== 10) {
    return false;
  }
  if (tipoDoc === "CC" && numeroDoc.length !== 10) {
    return false;
  }
  // Validar que solo contenga números
  return /^\d+$/.test(numeroDoc);
}

// Agregar eventos de click a todos los botones de votación
botones.forEach((boton) => {
  boton.addEventListener("click", async () => {
    const candidato = boton.dataset.candidato;
    
    // Preguntar tipo de documento
    const tipoDoc = prompt("¿Qué tipo de documento tienes?\nEscribe 'TI' para Tarjeta de Identidad o 'CC' para Cédula de Ciudadanía").toUpperCase();
    
    if (tipoDoc !== "TI" && tipoDoc !== "CC") {
      alert("Tipo de documento inválido. Por favor, ingresa 'TI' o 'CC'.");
      return;
    }

    // Pedir número de documento
    const numeroDoc = prompt("Por favor, ingresa tu número de documento:");
    
    // Validar el documento
    if (!validarDocumento(tipoDoc, numeroDoc)) {
      alert("Número de documento inválido. Debe tener 10 dígitos.");
      return;
    }

    // Verificar si ya votó
    const docCompleto = `${tipoDoc}-${numeroDoc}`;
    if (votosRealizados.has(docCompleto)) {
      alert("Este documento ya realizó su voto. No puede votar más de una vez.");
      return;
    }

    // Registrar el voto
    votosRealizados.add(docCompleto);
    votos[candidato]++; // Incrementar el contador de votos
    actualizarResultados(); // Actualizar la visualización
    alert(`¡Votaste por ${candidato}! 🎉`); // Mostrar confirmación
  });
});

// Función para actualizar la visualización de los resultados
function actualizarResultados() {
  listaResultados.innerHTML = ""; // Limpiar la lista actual
  // Iterar sobre cada candidato y sus votos
  for (const [nombre, cantidad] of Object.entries(votos)) {
    // Crear y agregar un nuevo elemento de lista con el conteo
    const li = document.createElement("li");
    li.textContent = `${nombre}: ${cantidad} votos`;
    listaResultados.appendChild(li);
  }
}

actualizarResultados();
