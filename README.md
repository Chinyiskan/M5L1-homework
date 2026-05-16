# 🧨 DuendeNotes — Home Challenge
### M5L1 · Extender la app con lógica y un componente

---

## Situación

GoblinSoft está contento — las notas ya persisten.
Pero el cliente volvió con más peticiones: quiere poder **eliminar notas**, **marcarlas como favoritas** y **buscarlas por texto**. Y el Tech Lead tiene una idea extra para dejar el código más limpio.

Reemplaza tu `notas.js` por la versión nueva del repo y trabaja solo ahí — excepto el Extra Pro, que vive en su propio archivo.

---

## Tickets

### 🎫 TICKET 1 — `eliminarNota(id)` · `notas.js`

Elimina del array la nota con ese id y persiste el resultado.

```
notas = notas.filter(function(n) { return ... })
guardarNotas(notas)
```

> `filter` no modifica el array original — construye uno nuevo. Por eso hay que reasignar: `notas = notas.filter(...)`.

---

### 🎫 TICKET 2 — `toggleFavorita(id)` · `notas.js`

Busca la nota con ese id y alterna su propiedad `favorita`. Retorna el nuevo valor.

```
let nota = notas.find(function(n) { return n.id === id })
nota.favorita = !nota.favorita   // ! invierte el booleano
```

> `find` devuelve una referencia al objeto dentro del array. Modificarlo modifica directamente el array — no hace falta reasignar `notas`.

---

### 🎫 TICKET 3 — `obtenerNotas(filtro)` · `notas.js`

Cuando hay texto en el buscador, retorna solo las notas que lo contengan en el título o en el contenido.

```
nota.titulo.toLowerCase().includes(filtro.toLowerCase())
```

> El esqueleto del `if` ya está — solo tienes que implementar el `filter` dentro del `else`.

---

### 🔥 BONUS — `borrarTodasLasNotas()` · `notas.js`

Vacía el array y llama a `limpiarStorage()`. Eso es todo.

```
notas = []
limpiarStorage()
```

> La diferencia entre `guardarNotas([])` y `limpiarStorage()`: el primero guarda un array vacío, el segundo borra la clave por completo. El duende gana limpiamente.

---

### ⚡ EXTRA PRO — Web Component `<nota-card>`

El Tech Lead propone un refactor: en lugar de construir el HTML de cada tarjeta dentro de `renderizarNotas` usando template strings, crear un componente propio.

**Crea el archivo `scripts/nota-card.js`** y regístralo en el HTML antes de los demás scripts.

La misión del componente:

1. Extender `HTMLElement` con una clase `NotaCard`
2. En el `constructor`, llamar a `super()`
3. Implementar el método `connectedCallback` — ahí construye el HTML interno de la tarjeta usando `this.innerHTML` con los atributos que reciba (`data-id`, `data-titulo`, `data-contenido`, `data-fecha`, `data-favorita`)
4. Registrarlo: `customElements.define('nota-card', NotaCard)`
5. En `ui.js`, dentro del `forEach` de `renderizarNotas`, reemplazar la construcción manual por:

```javascript
let card = document.createElement('nota-card')
card.dataset.id        = nota.id
card.dataset.titulo    = nota.titulo
card.dataset.contenido = nota.contenido
card.dataset.fecha     = nota.fecha
card.dataset.favorita  = nota.favorita
lista.appendChild(card)
```

> Los eventos de los botones (eliminar y favorita) siguen funcionando igual — la delegación en `app.js` los captura por clase. No hay que tocar `app.js`.

---

## Estado esperado al terminar

- Las notas se eliminan con el modal de explosión ✓
- El botón de estrella persiste entre recargas ✓
- El buscador filtra en tiempo real ✓
- El botón Purgar borra todo ✓
- *Extra Pro:* `renderizarNotas` usa `<nota-card>` en lugar de template strings ✓
