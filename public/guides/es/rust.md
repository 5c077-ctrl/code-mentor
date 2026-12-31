# Rust — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **Rust** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **Rust**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **Rust**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
- **Section 1: Rust Core**
  - Installation & Setup
  - Rust Ownership & Borrowing

## Programación Orientada a Objetos (POO) a fondo

- **Clases / Objetos / Instancias / Constructores / Encapsulación / Herencia / Polimorfismo / Abstracción / Interfaces / Contratos / Composición**
- **Support:** `struct + trait (no classes/inheritance)`
- **Diferencias nativas y limitaciones:** Rust has no classes or classical inheritance. It uses `struct`/`enum` for data, `impl` blocks with `new()` associated functions, module visibility (`pub`) for encapsulation, `trait` definitions for interfaces/abstraction, and generics or trait objects (`dyn Trait`) for polymorphism. Composition is the default.

```rust
trait Greeter { // Interface / Abstraction
    fn greet(&self) -> String;
}

struct Person { name: String } // Encapsulation (private by default)
impl Person {
    fn new(name: &str) -> Self { Self { name: name.to_string() } }
    fn name(&self) -> &str { &self.name }
}

struct Student { person: Person, track: String } // Composition
impl Greeter for Student { // Polymorphism via trait impl
    fn greet(&self) -> String {
        format!("Hi, I'm {} ({})", self.person.name(), self.track)
    }
}

fn introduce(g: &dyn Greeter) { println!("{}", g.greet()); }

fn main() {
    let s = Student { person: Person::new("Alex"), track: "Rust".into() };
    introduce(&s);
}
```

## Ejemplos comentados ejecutables
```rust
fn main() {
    println!("Hello Rust!");
}
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **Rust** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **Rust**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```rust
fn main() {
    println!("Hello Rust!");
}
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **Rust** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **Rust** (Main Programming Languages): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
