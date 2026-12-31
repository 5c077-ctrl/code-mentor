# Ruby on Rails — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **Ruby on Rails** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **Ruby on Rails**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **Ruby on Rails**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
- **Section 1: Rails Conventions**
  - Installation & Setup
  - Active Record & MVC Pattern

## Programación Orientada a Objetos (POO) a fondo

- **Clases / Objetos / Instancias / Constructores / Encapsulación / Herencia / Polimorfismo / Abstracción / Interfaces / Contratos / Composición**
- **Support:** `pure object-oriented (mixins)`
- **Diferencias nativas y limitaciones:** Everything in Ruby is an object. Ruby has single class inheritance and no `interface`/`abstract` keywords; it uses `module` mixins for shared behavior and duck typing for polymorphism.

```ruby
module Greeter # Mixin / Interface-like contract
  def greet; raise NotImplementedError; end
end

class Person
  attr_reader :name # Encapsulation
  def initialize(name) = @name = name # Constructor
end

class Student < Person # Inheritance
  include Greeter
  def initialize(name, track)
    super(name)
    @track = track
  end
  def greet = "Hi, I'm #{@name} (#{@track})" # Polymorphism
end

class Course # Composition
  def initialize(lead) = @lead = lead
  def intro = @lead.greet
end

puts Course.new(Student.new("Alex", "Ruby")).intro
```

## Ejemplos comentados ejecutables
```ruby
puts "Rails Engine Loaded"
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **Ruby on Rails** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **Ruby on Rails**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```ruby
puts "Rails Engine Loaded"
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **Ruby on Rails** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **Ruby on Rails** (Main Back-End Frameworks): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
