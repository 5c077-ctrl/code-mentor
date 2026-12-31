# Basic Computer Programming — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **Basic Computer Programming** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **Basic Computer Programming**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **Basic Computer Programming**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
- **Section 1: Programming Essentials**
  - Installation & Setup
  - What is Programming?
  - Pseudocode & Flowcharts
  - Variables, Types, & Literals
  - Operators & Arithmetic Expressions
  - Conditional Branching (`if / else / switch`)
  - Loops & Iteration (`for`, `while`, `do-while`)
  - Functions, Parameters, & Return Values
  - Scope & Variable Lifetime
  - Arrays & Collections
  - String Operations & Formatting
  - Input & Output Processing
  - Debugging Techniques & Error Messages
  - Exception Handling (`try / catch`)
  - Object-Oriented Programming (OOP) Intro
  - Code Style, Naming, & Documentation
  - Building a First Console Project

## Programación Orientada a Objetos (POO) a fondo

- **Clases / Objetos / Instancias / Constructores / Encapsulación / Herencia / Polimorfismo / Abstracción / Interfaces / Contratos / Composición**
- **Support:** `full (multi-paradigm)`
- **Diferencias nativas y limitaciones:** Python has no enforced compile-time `private` access (uses `_protected` / `__name_mangling` conventions) and no native `interface` keyword (uses `abc.ABC` or `typing.Protocol`). Supports multiple inheritance (resolved via C3 MRO).

```python
from abc import ABC, abstractmethod

# Interface / Abstraction via ABC
class Greeter(ABC):
    @abstractmethod
    def greet(self) -> str:
        pass

# Encapsulation via private attribute convention + property
class Person:
    def __init__(self, name: str):  # Constructor
        self._name = name

    @property
    def name(self) -> str:
        return self._name

# Inheritance + Polymorphism
class Student(Person, Greeter):
    def __init__(self, name: str, track: str):
        super().__init__(name)
        self.track = track

    def greet(self) -> str:
        return f"Hi, I'm {self.name} studying {self.track}!"

# Composition: Course has-a Instructor/Student
class Course:
    def __init__(self, title: str, greeter: Greeter):
        self.title = title
        self.greeter = greeter

    def intro(self) -> str:
        return f"[{self.title}] {self.greeter.greet()}"

student = Student("Alex", "Python")  # Object / Instance
print(Course("Python 101", student).intro())
```

## Ejemplos comentados ejecutables
```javascript
console.log("Programming Essentials Active!");
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **Basic Computer Programming** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **Basic Computer Programming**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```python
console.log("Programming Essentials Active!");
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **Basic Computer Programming** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **Basic Computer Programming** (Basics): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
