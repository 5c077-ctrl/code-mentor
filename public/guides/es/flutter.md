# Flutter — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **Flutter** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **Flutter**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **Flutter**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
- **Section 1: Flutter & Dart Foundations**
  - Installation & Setup
  - Stateless vs Stateful Widgets

## Programación Orientada a Objetos (POO) a fondo

- **Clases / Objetos / Instancias / Constructores / Encapsulación / Herencia / Polimorfismo / Abstracción / Interfaces / Contratos / Composición**
- **Support:** `full (classes closed by default)`
- **Diferencias nativas y limitaciones:** Kotlin classes and methods are `final` by default (you must mark them `open` to inherit/override). Supports `interface` with default methods, `abstract class`, `data class`, and delegation (`by`) for effortless composition.

```kotlin
interface Greeter { fun greet(): String }

open class Person(val name: String) // Must be open for inheritance

class Student(name: String, private val track: String) : Person(name), Greeter {
    override fun greet() = "Hi, I'm $name ($track)"
}

class Course(private val greeter: Greeter) : Greeter by greeter // Composition via delegation

fun main() {
    println(Course(Student("Alex", "Kotlin")).greet())
}
```

## Ejemplos comentados ejecutables
```dart
import "package:flutter/material.dart";
void main() => print("Flutter SDK Ready!");
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **Flutter** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **Flutter**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```kotlin
import "package:flutter/material.dart";
void main() => print("Flutter SDK Ready!");
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **Flutter** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **Flutter** (Learn Mobile Apps Development): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
