# React Native — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **React Native** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **React Native**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **React Native**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
- **Section 1: React Native Core**
  - Installation & Setup
  - Core Components & Flexbox Layout

## Programación Orientada a Objetos (POO) a fondo

- **Clases / Objetos / Instancias / Constructores / Encapsulación / Herencia / Polimorfismo / Abstracción / Interfaces / Contratos / Composición**
- **Support:** `full structural class OOP (compile-time types)`
- **Diferencias nativas y limitaciones:** TypeScript adds `interface`, `abstract`, `public`/`private`/`protected`, and generics on top of JavaScript. Types and interfaces are **erased at runtime** (structural typing), unlike nominal runtime types in Java/C#.

```typescript
interface Greeter { greet(): string; } // Interface (compile-time)

abstract class Person { // Abstraction
  constructor(private readonly name: string) {} // Encapsulation + Constructor
  getName(): string { return this.name; }
  abstract role(): string;
}

class Student extends Person implements Greeter { // Inheritance
  constructor(name: string, private track: string) { super(name); }
  role(): string { return "Student"; }
  greet(): string { return `Hi, I'm ${this.getName()} (${this.track})`; } // Polymorphism
}

class Course { // Composition
  constructor(private lead: Greeter) {}
  start(): void { console.log(this.lead.greet()); }
}

new Course(new Student("Alex", "TypeScript")).start();
```

## Ejemplos comentados ejecutables
```javascript
import { Text, View } from "react-native";
console.log("React Native Ready!");
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **React Native** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **React Native**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```typescript
import { Text, View } from "react-native";
console.log("React Native Ready!");
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **React Native** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **React Native** (Learn Mobile Apps Development): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
