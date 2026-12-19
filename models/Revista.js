const Item = require("./Item.js");
const { ValidationError } = require("../errors/HttpError.js");

// ============================================================================
// PASO 2 · Revista  (herencia + polimorfismo)
// Teoría: lecturas/02-herencia-polimorfismo.md
// Instrucciones completas en el README. Verifica con:  npm run test:2
// ============================================================================

// TODO 2.9 · Convierte esta clase en hija de Item (extends).
  class Revista extends Item {
  static MULTA_POR_DIA = 500;
  #numeroEdicion;

  constructor({ id, titulo, disponible, numeroEdicion } = {}) {
  super({ id, titulo, disponible });
  this.numeroEdicion = numeroEdicion;
}

get numeroEdicion() {
  return this.#numeroEdicion;
}

set numeroEdicion(valor) {
  if (typeof valor !== "number" || valor < 1 || !Number.isInteger(valor)) {
    throw new ValidationError("El número de edición es obligatorio y debe ser un entero positivo");
  }
  this.#numeroEdicion = valor;
}

get tipo() {
  return "revista";
}

calcularMulta(diasRetraso) {
  if (diasRetraso <= 0) return 0;
  return diasRetraso * Revista.MULTA_POR_DIA;
}

toJSON() {
  return { ...super.toJSON(), numeroEdicion: this.#numeroEdicion };
}

  // TODO 2.10 · Atributo estático MULTA_POR_DIA = 500.

  // TODO 2.11 · Campo privado #numeroEdicion.

  // TODO 2.12 · constructor({ id, titulo, disponible, numeroEdicion } = {})
  }

  // TODO 2.10 · Atributo estático MULTA_POR_DIA = 500.

  // TODO 2.11 · Campo privado #numeroEdicion.

  // TODO 2.12 · constructor({ id, titulo, disponible, numeroEdicion } = {})
  //            Igual que en Libro: super(...) y luego el setter de numeroEdicion.

  // TODO 2.13 · Getter y setter de `numeroEdicion`.
  //            El setter lanza ValidationError si no es un ENTERO mayor o igual a 1.

  // TODO 2.14 · Sobrescribe el getter `tipo`: devuelve "revista".

  // TODO 2.15 · Sobrescribe calcularMulta(diasRetraso): días * MULTA_POR_DIA (0 si es 0 o negativo).

  // TODO 2.16 · Sobrescribe toJSON(): super.toJSON() más `numeroEdicion`.
 

module.exports = Revista;
