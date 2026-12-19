const MemoryRepository = require("./MemoryRepository.js");
const Libro = require("../models/Libro.js");
const Revista = require("../models/Revista.js");
const { ValidationError } = require("../errors/HttpError.js");

// ============================================================================
// PASO 3 · ItemRepository  (herencia de una clase abstracta + polimorfismo)
// Teoría: lecturas/03-repositorio-metodo-plantilla.md
// Instrucciones completas en el README. Verifica con:  npm run test:3
//
// Lee primero controller/MemoryRepository.js: ahí está la plantilla que vas a completar.
// ============================================================================

// TODO 3.1 · Haz que ItemRepository sea hija de MemoryRepository (extends).
class ItemRepository extends MemoryRepository {
  validar(datos) {
    if (datos === null || typeof datos !== "object" || Array.isArray(datos)) {
      throw new ValidationError("Los datos deben ser un objeto");
    }

    if (!Object.hasOwn(datos, "tipo") || (datos.tipo !== "libro" && datos.tipo !== "revista")) {
      throw new ValidationError("Tipo de ítem inválido");
    }
  }

  construir(id, datos) {
    if (datos.tipo === "libro") {
      return new Libro({ ...datos, id });
    }

    return new Revista({ ...datos, id });
  }
}

module.exports = ItemRepository;
