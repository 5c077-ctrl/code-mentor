# Elixir — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **Elixir** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **Elixir**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **Elixir**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
- **Section 1: Elixir Core**
  - Installation & Setup
  - Pattern Matching & Immutability

## Programación Orientada a Objetos (POO) a fondo

- **Clases / Objetos / Instancias / Constructores / Encapsulación / Herencia / Polimorfismo / Abstracción / Interfaces / Contratos / Composición**
- **Support:** `functional immutable (no classes/inheritance)`
- **Diferencias nativas y limitaciones:** Elixir has no classes, objects, inheritance, or mutable state. It models data with immutable `defstruct`, polymorphism with `defprotocol`/`defimpl`, contracts with `@behaviour`/`@callback`, and composition with pipelines (`|>`) and modules.

```elixir
defprotocol Greeter do # Polymorphic interface
  def greet(entity)
end

defmodule Student do
  defstruct [:name, :track] # Immutable data structure
end

defimpl Greeter, for: Student do
  def greet(%Student{name: n, track: t}), do: "Hi, I'm #{n} (#{t})"
end

IO.puts(Greeter.greet(%Student{name: "Alex", track: "Elixir"}))
```

## Ejemplos comentados ejecutables
```elixir
IO.puts "Hello Elixir!"
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **Elixir** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **Elixir**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```elixir
IO.puts "Hello Elixir!"
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **Elixir** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **Elixir** (Main Programming Languages): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
