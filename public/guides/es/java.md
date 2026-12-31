# Java — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **Java** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **Java**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **Java**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
- **Section 1: Java Basics & Syntax**
  - Installation & Setup
  - Java Data Types & Variables
  - Java Classes, Methods, & OOP
  - Java Collections (List, Set, Map)
  - Java Streams API & Lambdas

## Programación Orientada a Objetos (POO) a fondo

- **Clases / Objetos / Instancias / Constructores / Encapsulación / Herencia / Polimorfismo / Abstracción / Interfaces / Contratos / Composición**
- **Support:** `full (class-based OOP)`
- **Diferencias nativas y limitaciones:** Java does not support multiple class inheritance (prevents diamond ambiguity); instead a class can implement multiple `interface` contracts. Primitive types exist alongside objects.

```java
interface Greeter { // Interface
    String greet();
}

abstract class Person { // Abstraction
    private final String name; // Encapsulation
    public Person(String name) { this.name = name; } // Constructor
    public String getName() { return name; }
    public abstract String role();
}

class Student extends Person implements Greeter { // Inheritance
    private final String track;
    public Student(String name, String track) {
        super(name);
        this.track = track;
    }
    @Override public String role() { return "Learner"; } // Polymorphism
    @Override public String greet() { return "Hi, I'm " + getName() + " (" + track + ")"; }
}

class Course { // Composition
    private final Greeter lead;
    public Course(Greeter lead) { this.lead = lead; }
    public void welcome() { System.out.println(lead.greet()); }
}

public class Main {
    public static void main(String[] args) {
        new Course(new Student("Alex", "Java")).welcome();
    }
}
```

## Ejemplos comentados ejecutables
```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello Java!");
    }
}
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **Java** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **Java**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello Java!");
    }
}
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **Java** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **Java** (Main Programming Languages): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
