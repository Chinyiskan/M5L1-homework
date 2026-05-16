// ============================================================
//  DuendeNotes — notas.js
//  Modelo de datos: lógica pura de notas (sin DOM)
// ============================================================

// Array en memoria — fuente de verdad durante la sesión
let notas = [];


// ────────────────────────────────────────────────────────────
//  inicializarNotas() — DADA ✅
// ────────────────────────────────────────────────────────────
function inicializarNotas() {
    notas = cargarNotas();
}


// ────────────────────────────────────────────────────────────
//  crearNota() — RESUELTA EN CLASE ✅
// ────────────────────────────────────────────────────────────
function crearNota(titulo, contenido) {
    let nota = {
        id:        Date.now(),
        titulo:    titulo.trim(),
        contenido: contenido.trim(),
        fecha:     new Date().toLocaleDateString('es-ES', {
                       day: '2-digit', month: 'short', year: 'numeric'
                   }),
        favorita:  false
    };
    notas.unshift(nota);
    guardarNotas(notas);
    return nota;
}


// ────────────────────────────────────────────────────────────
//  🎫 TICKET 1 HOMEWORK — eliminarNota(id)
//
//  Elimina del array la nota que tenga ese id y persiste el resultado.
//
//  Pista: filter construye un array nuevo manteniendo solo
//         las notas cuyo id sea DIFERENTE al que queremos borrar.
//         Recuerda llamar a guardarNotas(notas) al terminar.
// ────────────────────────────────────────────────────────────
function eliminarNota(id) {
    // TODO

}


// ────────────────────────────────────────────────────────────
//  🎫 TICKET 2 HOMEWORK — toggleFavorita(id)
//
//  Busca la nota por id y alterna su propiedad favorita.
//  Retorna el nuevo valor de favorita (true o false).
//
//  Pista: usa find para encontrar la nota.
//         El operador ! invierte un booleano: !true → false, !false → true
//         Recuerda guardar y retornar nota.favorita al final.
// ────────────────────────────────────────────────────────────
function toggleFavorita(id) {
    // TODO

    return false; // ← reemplaza este return cuando implementes la función
}


// ────────────────────────────────────────────────────────────
//  🎫 TICKET 3 HOMEWORK — obtenerNotas(filtro)
//
//  Si el filtro está vacío retorna todas las notas.
//  Si hay texto, retorna solo las notas cuyo titulo O contenido
//  incluyan ese texto (sin distinguir mayúsculas).
//
//  Pista: usa .toLowerCase() en ambos lados de la comparación.
//         String.includes(texto) devuelve true si el texto está contenido.
//         Recuerda que el || significa "o" — basta que uno de los dos coincida.
// ────────────────────────────────────────────────────────────
function obtenerNotas(filtro) {
    if (!filtro || filtro.trim() === '') {
        return notas;
    }

    // TODO — filtra el array y retorna solo las coincidencias

}


// ────────────────────────────────────────────────────────────
//  🔥 BONUS HOMEWORK — borrarTodasLasNotas()
//
//  Vacía el array y borra la entrada de localStorage por completo.
//  A diferencia de guardar un array vacío, limpiarStorage() usa
//  removeItem — elimina la clave como si nunca hubiera existido.
// ────────────────────────────────────────────────────────────
function borrarTodasLasNotas() {
    // TODO

}


// ────────────────────────────────────────────────────────────
//  totalNotas() — DADA ✅
// ────────────────────────────────────────────────────────────
function totalNotas() {
    return notas.length;
}
