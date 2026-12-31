# C++ — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **C++** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **C++**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **C++**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
- **Section 1: C++ Essentials**
  - Installation & Setup
  - Pointers, References, & Memory
  - C++ Classes, Constructors, & RAII
  - C++ Standard Template Library (STL)

## Programación Orientada a Objetos (POO) a fondo

- **Clases / Objetos / Instancias / Constructores / Encapsulación / Herencia / Polimorfismo / Abstracción / Interfaces / Contratos / Composición**
- **Support:** `full (multi-paradigm)`
- **Diferencias nativas y limitaciones:** C++ has no native `interface` keyword; interfaces are modeled as pure abstract classes (all pure virtual methods `= 0` and virtual destructor). Supports multiple inheritance (requires `virtual` inheritance to avoid diamond duplicates) and deterministic destructors (RAII).

```cpp
#include <iostream>
#include <memory>
#include <string>

// Interface via pure abstract class
class Greeter {
public:
    virtual std::string greet() const = 0;
    virtual ~Greeter() = default;
};

class Person { // Encapsulation + Constructor
    std::string name;
public:
    explicit Person(std::string n) : name(std::move(n)) {}
    const std::string& getName() const { return name; }
};

class Student : public Person, public Greeter { // Inheritance + Polymorphism
    std::string track;
public:
    Student(std::string n, std::string t) : Person(std::move(n)), track(std::move(t)) {}
    std::string greet() const override { return "Hi, I'm " + getName() + " (" + track + ")"; }
};

class Course { // Composition via smart pointer
    std::shared_ptr<Greeter> greeter;
public:
    explicit Course(std::shared_ptr<Greeter> g) : greeter(std::move(g)) {}
    void start() const { std::cout << greeter->greet() << std::endl; }
};

int main() {
    Course(std::make_shared<Student>("Alex", "C++")).start();
    return 0;
}
```

## Ejemplos comentados ejecutables
```cpp
#include <iostream>
int main() {
    std::cout << "Hello C++!" << std::endl;
    return 0;
}
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **C++** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **C++**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```cpp
#include <iostream>
int main() {
    std::cout << "Hello C++!" << std::endl;
    return 0;
}
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **C++** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **C++** (Main Programming Languages): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
