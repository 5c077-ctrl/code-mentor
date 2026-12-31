# Go (Golang) — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **Go (Golang)** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **Go (Golang)**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **Go (Golang)**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
- **Section 1: Go Fundamentals**
  - Installation & Setup
  - Goroutines & Channels

## Programación Orientada a Objetos (POO) a fondo

- **Clases / Objetos / Instancias / Constructores / Encapsulación / Herencia / Polimorfismo / Abstracción / Interfaces / Contratos / Composición**
- **Support:** `struct + interface (no classes/inheritance)`
- **Diferencias nativas y limitaciones:** Go intentionally omits classes, constructors, and classical inheritance. Instead it uses `struct` types, `NewX(...)` factory functions, exported/unexported identifiers (capitalization for encapsulation), implicit `interface` satisfaction (duck typing), and struct embedding (composition over inheritance).

```go
package main
import "fmt"

type Greeter interface { // Implicit interface
    Greet() string
}

type Person struct {
    name string // unexported field (encapsulation)
}

func NewPerson(name string) Person { return Person{name: name} } // Constructor pattern
func (p Person) Name() string { return p.name }

type Student struct {
    Person // Composition via embedding (not inheritance)
    Track  string
}

func (s Student) Greet() string { return fmt.Sprintf("Hi, I'm %s (%s)", s.Name(), s.Track) }

func main() {
    var g Greeter = Student{Person: NewPerson("Alex"), Track: "Go"}
    fmt.Println(g.Greet())
}
```

## Ejemplos comentados ejecutables
```go
package main
import "fmt"
func main() {
    fmt.Println("Hello Go!")
}
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **Go (Golang)** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **Go (Golang)**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```go
package main
import "fmt"
func main() {
    fmt.Println("Hello Go!")
}
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **Go (Golang)** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **Go (Golang)** (Main Programming Languages): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
