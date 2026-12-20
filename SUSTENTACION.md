# Sustentación — POO I

**Nombre:** Santiago Riascos
**Fecha:** 19 de diciembre de 2026
**Enlace del repositorio:** https://github.com/santiagoriascos/api-biblioteca-poo

> Respuestas escritas con mis propias palabras y basadas en el código del proyecto.

---

### 1. Clase abstracta
¿Por qué `new Item(...)` lanza un error? ¿Qué es `new.target` y cómo ayuda a que `Item` sea abstracta? ¿Qué ventaja tiene que `Item` obligue a sus hijas a implementar `calcularMulta()`?

**Respuesta:**

`new Item(...)` lanza un error porque `Item` representa una idea general y no un elemento concreto. En el constructor comparo `new.target` con `Item`; `new.target` indica la clase con la que comenzó la instancia. Cuando es exactamente `Item`, lanza `TypeError`, pero al crear `Libro` o `Revista` conserva el tipo hijo y permite la creación. Además, obligar a implementar `calcularMulta()` evita que un ítem quede sin una forma definida de calcular su multa.

**Dónde está en mi código (archivo:línea):** `models/Item.js:15-17` y `models/Item.js:69-71`.

### 2. Encapsulación
¿Qué diferencia hay entre `#titulo` y `_titulo`? ¿Por qué `id` no tiene setter? ¿Por qué el estado `disponible` solo cambia con `prestar()` y `devolver()`?

**Respuesta:**

`#titulo` es privacidad real de JavaScript: solo puede usarse dentro de `Item` y las clases externas no pueden modificarlo directamente. `_titulo` es solo una convención y se puede cambiar desde fuera. `id` no tiene setter porque identifica al registro y no debería modificarse después de crear el objeto. `disponible` solo cambia con `prestar()` y `devolver()` para aplicar las reglas de la biblioteca y evitar estados inconsistentes.

**Dónde está en mi código (archivo:línea):** `models/Item.js:10-12`, `models/Item.js:28-45` y `models/Item.js:48-62`.

### 3. Herencia
¿Qué hace `super(...)` en el constructor de `Libro`? ¿Qué error aparece si lo olvido y por qué? ¿Qué hace `super.toJSON()` y por qué es mejor que copiar los campos del padre?

**Respuesta:**

`super(...)` ejecuta el constructor de `Item` antes de inicializar el dato propio de `Libro`, como `autor`. Sin esa llamada aparece `ReferenceError: Must call super constructor...`, porque una clase hija no puede usar `this` antes de preparar al padre. `super.toJSON()` reutiliza la representación del padre y agrega `autor`, evitando duplicar `id`, `titulo`, `disponible` y `tipo`.

**Dónde está en mi código (archivo:línea):** `models/Libro.js:11-17` y `models/Libro.js:40-42`.

### 4. Polimorfismo
Tengo un arreglo con libros y revistas mezclados. ¿Cómo calculo el total de multas sin usar `if` por tipo? Señala **dos** lugares de mi proyecto donde hay polimorfismo.

**Respuesta:**

Puedo sumar las multas llamando a `item.calcularMulta(dias)` sobre cada elemento. Cada objeto ejecuta su propia implementación según sea `Libro` o `Revista`, sin preguntar el tipo. También aparece polimorfismo en `construir()`, que crea una clase concreta distinta según `datos.tipo`, y en `toJSON()`, donde cada hija agrega sus propios datos.

**Dónde está en mi código (archivo:línea):** `models/Libro.js:34-38`, `models/Revista.js:35-38` y `controller/ItemRepository.js:26-32`.

### 5. Composición e inyección de dependencias
¿Por qué `ItemController` recibe el repositorio por el constructor en lugar de heredar de él o crearlo por dentro? ¿Qué ventaja se vio en las pruebas del paso 4 (donde se usó un middleware falso)?

**Respuesta:**

Un controller usa un repositorio, pero no es un repositorio, por eso conviene composición en vez de herencia. Recibirlo por el constructor permite reemplazar la implementación real por otra falsa o de memoria en las pruebas. En el Paso 4 se usó `middlewareAbierto` para probar las rutas del controller sin depender del middleware de autenticación todavía.

**Dónde está en mi código (archivo:línea):** `controller/ItemController.js:10-19` y `test/paso4-api.test.js:5-12`.

### 6. `this` y middleware
¿Por qué los métodos del controller y del middleware son funciones flecha? ¿Qué pasaría con `this` si fueran métodos normales? Explica con tus palabras la diferencia entre el error **401** y el **403**, y por qué `requireRole("admin")` es una fábrica.

**Respuesta:**

Las funciones flecha mantienen el `this` de la instancia aunque Express las llame sueltas. Con métodos normales, `this` podría perderse y dar `undefined` al consultar `#repositorio` o `#authService`. El 401 significa que no se conoce una identidad válida, mientras que el 403 significa que la identidad existe pero no tiene permiso. `requireRole("admin")` es una fábrica porque recibe los roles al configurar la ruta y devuelve el middleware real con `(req, res, next)`.

**Dónde está en mi código (archivo:línea):** `controller/ItemController.js:18-55`, `middleware/AuthMiddleware.js:10-39` y `routes/items.js:12-21`.

---

### Autoevaluación

- Lo que más me costó:
  Entender el funcionamiento de `super(...)`, los campos privados y el paso de `this` cuando Express recibe funciones del controller o middleware.

- Lo que aprendí:
  Aprendí a separar responsabilidades entre modelo, repositorio, controller, rutas y middleware. También entendí mejor encapsulación, herencia, polimorfismo, composición y pruebas automáticas.

- Si tuviera que agregar un nuevo tipo de ítem (por ejemplo, `Dvd`), tendría que modificar estos archivos:
  `models/Dvd.js`, `controller/ItemRepository.js`, `test/paso2-herencia.test.js` y `test/paso3-repositorio.test.js`. También agregaría el tipo a las pruebas y, si necesitara una regla nueva, al repositorio o al controlador solo si fuera parte de la API.
