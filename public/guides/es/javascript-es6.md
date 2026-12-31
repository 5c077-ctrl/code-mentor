# JavaScript (ES6+) — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **JavaScript (ES6+)** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **JavaScript (ES6+)**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **JavaScript (ES6+)**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
- **Section 1: JS Core & DOM**
  - Installation & Setup
  - DOM Manipulation & Event Listeners
  - Async / Await & Fetch API

## Programación Orientada a Objetos (POO) a fondo

- **Clases / Objetos / Instancias / Constructores / Encapsulación / Herencia / Polimorfismo / Abstracción / Interfaces / Contratos / Composición**
- **Support:** `prototype-based with ES6 class syntax`
- **Diferencias nativas y limitaciones:** JavaScript is prototype-based; `class` is syntactic sugar over prototypes. It has no native `interface` or `abstract` keywords (use TypeScript or runtime checks). True encapsulation is supported with `#private` fields.

```javascript
class Person {
  #name; // True private field (encapsulation)
  constructor(name) { this.#name = name; } // Constructor
  get name() { return this.#name; }
  greet() { return `Hi, I'm ${this.#name}`; }
}

class Student extends Person { // Inheritance
  constructor(name, track) {
    super(name);
    this.track = track;
  }
  greet() { return `${super.greet()} studying ${this.track}`; } // Polymorphism
}

class Course { // Composition
  constructor(title, member) {
    this.title = title;
    this.member = member;
  }
  intro() { return `[${this.title}] ${this.member.greet()}`; }
}

console.log(new Course("JS ES6+", new Student("Alex", "JavaScript")).intro());
```

## Ejemplos comentados ejecutables
```javascript
console.log("JavaScript Engine Active!");
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **JavaScript (ES6+)** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **JavaScript (ES6+)**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```javascript
console.log("JavaScript Engine Active!");
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **JavaScript (ES6+)** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **JavaScript (ES6+)** (Web Development Essentials): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
