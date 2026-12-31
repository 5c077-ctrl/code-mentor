# Swift — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **Swift** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **Swift**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **Swift**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
- **Section 1: Swift Core**
  - Installation & Setup
  - Swift Optionals & Protocols

## Programación Orientada a Objetos (POO) a fondo

- **Clases / Objetos / Instancias / Constructores / Encapsulación / Herencia / Polimorfismo / Abstracción / Interfaces / Contratos / Composición**
- **Support:** `protocol-oriented + class OOP`
- **Diferencias nativas y limitaciones:** Swift favors value types (`struct`) and `protocol` extensions (Protocol-Oriented Programming) over deep class inheritance. Single inheritance applies only to `class` types, while both `struct` and `class` conform to protocols.

```swift
protocol Greeter { func greet() -> String } // Interface

class Person {
    private let name: String // Encapsulation
    init(name: String) { self.name = name } // Constructor
    func getName() -> String { name }
}

class Student: Person, Greeter { // Inheritance + Protocol
    private let track: String
    init(name: String, track: String) {
        self.track = track
        super.init(name: name)
    }
    func greet() -> String { "Hi, I'm \(getName()) (\(track))" }
}

struct Course { let lead: Greeter } // Composition
print(Course(lead: Student(name: "Alex", track: "Swift")).lead.greet())
```

## Ejemplos comentados ejecutables
```swift
print("Hello Swift!")
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **Swift** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **Swift**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```swift
print("Hello Swift!")
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **Swift** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **Swift** (Main Programming Languages): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
