# C Language — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **C Language** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **C Language**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **C Language**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
- **Section 1: C Programming Core**
  - Installation & Setup
  - Dynamic Memory: malloc, free, & realloc

## Programación Orientada a Objetos (POO) a fondo

- **Clases / Objetos / Instancias / Constructores / Encapsulación / Herencia / Polimorfismo / Abstracción / Interfaces / Contratos / Composición**
- **Support:** `simulated (procedural — no native OOP)`
- **Diferencias nativas y limitaciones:** C lacks native classes, constructors, access modifiers, inheritance, polymorphism, and interfaces. You emulate them using `struct` (data), opaque pointers in headers (encapsulation), init/destroy functions (constructors/destructors), function pointer tables / vtables (polymorphism/interfaces), and struct embedding (composition).

```c
#include <stdio.h>

typedef struct Greeter Greeter;
struct Greeter { // Simulated interface (vtable)
    void (*greet)(const Greeter* self);
};

typedef struct { // Simulated class via struct + composition
    Greeter base;
    const char* name;
} Student;

void student_greet(const Greeter* self) {
    const Student* s = (const Student*)self;
    printf("Hi, I'm %s (C OOP pattern)\n", s->name);
}

Student Student_create(const char* name) { // Simulated constructor
    Student s = { { student_greet }, name };
    return s;
}

int main(void) {
    Student s = Student_create("Alex");
    s.base.greet((const Greeter*)&s); // Polymorphic call
    return 0;
}
```

## Ejemplos comentados ejecutables
```c
#include <stdio.h>
int main() {
    printf("Hello C!\n");
    return 0;
}
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **C Language** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **C Language**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```c
#include <stdio.h>
int main() {
    printf("Hello C!\n");
    return 0;
}
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **C Language** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **C Language** (Main Programming Languages): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
