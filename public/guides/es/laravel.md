# Laravel — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **Laravel** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **Laravel**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **Laravel**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
- **Section 1: Laravel Basics**
  - Installation & Setup
  - Laravel Routing, Controllers, & Eloquent ORM

## Programación Orientada a Objetos (POO) a fondo

- **Clases / Objetos / Instancias / Constructores / Encapsulación / Herencia / Polimorfismo / Abstracción / Interfaces / Contratos / Composición**
- **Support:** `full class-based OOP + traits`
- **Diferencias nativas y limitaciones:** PHP supports single inheritance, `interface`, `abstract class`, `public`/`protected`/`private` visibility, constructors (`__construct`), and `trait` mixins for horizontal code reuse (avoiding multiple inheritance).

```php
<?php
interface Greeter { public function greet(): string; }

abstract class Person {
    public function __construct(private string $name) {} // Encapsulation + Constructor
    public function getName(): string { return $this->name; }
}

class Student extends Person implements Greeter { // Inheritance
    public function __construct(string $name, private string $track) {
        parent::__construct($name);
    }
    public function greet(): string {
        return "Hi, I'm {$this->getName()} ({$this->track})";
    }
}

echo (new Student("Alex", "PHP"))->greet() . PHP_EOL;
```

## Ejemplos comentados ejecutables
```php
<?php echo "Laravel CLI Ready"; ?>
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **Laravel** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **Laravel**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```php
<?php echo "Laravel CLI Ready"; ?>
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **Laravel** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **Laravel** (Main Back-End Frameworks): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
