# Basic Computer Science — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **Basic Computer Science** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **Basic Computer Science**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **Basic Computer Science**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
- **Section 1: Computer Science Foundations**
  - Installation & Setup
  - Binary & Number Systems
  - Boolean Logic & Truth Tables
  - Logic Gates & Circuit Design
  - Data Representation: ASCII & Unicode
  - Floating Point Arithmetic (IEEE 754)
  - Algorithm Complexity & Big O Notation
  - Arrays & Memory Allocation
  - Linked Lists (Singly & Doubly)
  - Stacks & Queues
  - Hash Tables & Hash Functions
  - Recursion & Call Stack
  - Linear Search vs Binary Search
  - Bubble Sort & Insertion Sort
  - Merge Sort & Quick Sort
  - Trees & Binary Search Trees (BST)
  - Graph Theory Basics
  - Graph Traversals: BFS & DFS
  - Dijkstra's Shortest Path Algorithm
  - Greedy Algorithms
  - Dynamic Programming & Memoization
  - Compiler & Interpreter Pipeline
  - Memory Management: Heap vs Stack
  - Garbage Collection Mechanisms
  - Operating System Concurrency & Threads
  - Mutexes, Semaphores, & Deadlocks
  - Database Normalization & ACID Properties
  - Cryptography & Hashing (RSA, AES, SHA-256)
  - P vs NP Complexity Classes

## Ejemplos comentados ejecutables
```python
print(bin(42))
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **Basic Computer Science** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **Basic Computer Science**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```python
print(bin(42))
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **Basic Computer Science** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **Basic Computer Science** (Basics): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
