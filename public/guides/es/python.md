# Python — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **Python** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **Python**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **Python**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
- **Section 1: Basics**
  - Installation & Setup
  - Getting started
  - Execute Python scripts
  - Variables and Types
  - Python Strings (With Examples)
  - Python String replace() Method
  - join() function in Python
  - String find() in Python
  - Python String split() Method
  - Generate Random Numbers in Python
  - How to read keyboard-input?
- **Section 2: Control Structure**
  - Conditional Branching (if, elif, else)
  - For Loops & Iteration
  - While Loops & Condition Checks
  - Loop Control: break & continue
  - Match Case Statements (Python 3.10+)
- **Section 3: Data and operations**
  - Numbers & Arithmetic Operators
  - Booleans & Logical Operators
  - Dictionaries & Key-Value Pairs
  - Tuples & Sets
  - Bitwise Operations in Python
- **Section 4: Functions**
  - Defining Functions & Return Values
  - Default & Keyword Arguments
  - Arbitrary Arguments (*args, **kwargs)
  - Lambda Functions & Higher-Order Functions
  - Decorators & Generators
- **Section 5: Lists**
  - List Creation & Indexing
  - List Slicing & Operations
  - List Methods (append, extend, pop, remove)
  - List Comprehensions
  - Sorting Lists & Custom Keys
- **Section 6: File Handling**
  - Opening & Reading Text Files
  - Writing & Appending to Files
  - Working with JSON Data
  - CSV File Operations
  - File Paths & OS File System (`os` & `pathlib`)
- **Section 7: Audio**
  - Audio Data Structures & Waveform Basics
  - Reading & Writing WAV Files (`wave` module)
  - Synthesizing Sine Wave Audio Tones
  - Audio Processing with Librosa & Pygame
  - Building a Python MP3 / WAV Audio Player
- **Section 8: OOP**
  - Classes, Objects, & `__init__` Constructor
  - Instance vs Class Attributes & Methods
  - Inheritance & `super()` Function
  - Encapsulation & Private Members
  - Polymorphism, Dunder Methods, & Abstract Classes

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
```python
print("Hello, Python!")
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **Python** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **Python**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```python
print("Hello, Python!")
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **Python** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **Python** (Main Programming Languages): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
