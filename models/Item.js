const { ValidationError, ConflictError } = require("../errors/HttpError.js");

// ============================================================================
// PASO 1 · Clase abstracta Item  (abstracción + encapsulación)
// Teoría: lecturas/01-clases-abstraccion-encapsulacion.md
// Instrucciones completas en el README. Verifica con:  npm run test:1
// ============================================================================

class Item {
  #id;
  #titulo;
  #disponible;

  constructor({ id, titulo, disponible = true } = {}) {
    if (new.target === Item) {
      throw new TypeError("Item es abstracta");
    }

    if (typeof disponible !== "boolean") {
      throw new ValidationError("Disponible debe ser booleano");
    }

    this.#id = id;
    this.#disponible = disponible;
    this.titulo = titulo;
  }

  get id() {
    return this.#id;
  }

  get titulo() {
    return this.#titulo;
  }

  set titulo(valor) {
    if (typeof valor !== "string" || valor.trim() === "") {
      throw new ValidationError("El título es obligatorio");
    }

    this.#titulo = valor.trim();
  }

  get disponible() {
    return this.#disponible;
  }

  prestar() {
    if (!this.#disponible) {
      throw new ConflictError("El ítem ya está prestado");
    }

    this.#disponible = false;
  }

  devolver() {
    if (this.#disponible) {
      throw new ConflictError("El ítem ya está disponible");
    }

    this.#disponible = true;
  }

  get tipo() {
    throw new Error("La subclase debe implementar tipo");
  }

  calcularMulta(diasRetraso) {
    throw new Error("La subclase debe implementar calcularMulta()");
  }

  toJSON() {
    return {
      id: this.#id,
      titulo: this.#titulo,
      disponible: this.#disponible,
      tipo: this.tipo,
    };
  }
}

module.exports = Item;


    // TODO 1.2 · Item es ABSTRACTA: no debe poder instanciarse con `new Item(...)`.
    //           Pista: new.target. Si es Item, lanza un TypeError.

    // TODO 1.3 · `disponible` debe ser booleano; si no, lanza ValidationError.

    // TODO 1.4 · Guarda #id y #disponible.
    //           El título guárdalo con el SETTER (this.titulo = titulo) para reutilizar su validación.
  

  // TODO 1.5 · Getter `id`. Es de SOLO LECTURA: no escribas setter.

  // TODO 1.6 · Getter y setter de `titulo`.
  //           El setter lanza ValidationError("El título es obligatorio") si no es un string
  //           o está vacío (o solo espacios), y guarda el valor con trim().

  // TODO 1.7 · Getter `disponible`. También de SOLO LECTURA.

  // TODO 1.8 · Método prestar(): si ya está prestado lanza ConflictError; si no, queda no disponible.

  // TODO 1.9 · Método devolver(): si ya está disponible lanza ConflictError; si no, queda disponible.

  // TODO 1.10 · Miembros ABSTRACTOS (las hijas deben sobrescribirlos). Si alguien los usa sin
  //            sobrescribirlos, deben lanzar un Error:
  //              get tipo()
  //              calcularMulta(diasRetraso)

  // TODO 1.11 · toJSON(): devuelve { id, titulo, disponible, tipo }.
  //            (Los campos privados no se convierten a JSON solos.)
