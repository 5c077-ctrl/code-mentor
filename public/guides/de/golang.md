# Go (Golang) — Vollständiger eigenständiger Leitfaden

> Eigenständige Offline-Referenz — keine externe Website nötig.

## Lernziele
- Architektur, Syntax und Denkmodell von **Go (Golang)** von Grund auf verstehen.
- Systematisch von Grundlagen zu mittleren Mustern und fortgeschrittenen Produktionstechniken aufsteigen.
- Sauberen, kommentierten Code eigenständig schreiben, debuggen und refaktorieren.
- Typische Fehler, Randfälle sowie Leistungs- und Sicherheitsabwägungen erkennen.
- Wissen direkt anhand praktischer Übungen mit Musterlösungen festigen.

## Konzepte: Vom Anfänger bis zum Fortgeschrittenen

### Anfängerniveau
- Einrichtung, Umgebung und Grundbegriffe in **Go (Golang)**.
- Grundbausteine: Eingaben, Ausgaben, Zustand, Datenstrukturen und Kontrollfluss.
- Fehlermeldungen richtig lesen und Verhalten Schritt für Schritt prüfen.

### Mittelstufe
- Modulares Design: klare Trennung von Verantwortlichkeiten und Wiederverwendung.
- Fehlerbehandlung, Validierung, Tests und nachvollziehbare Zustandsänderungen.
- Arbeit mit realen Daten, Konfiguration und asynchronen Abläufen.

### Fortgeschrittenenniveau
- Performance-Optimierung, Ressourceneffizienz und Skalierbarkeit in **Go (Golang)**.
- Sicherheitshärtung, Beobachtbarkeit, Wartbarkeit und Produktionsreife.
- Architektur-Kompromisse: wann man vereinfacht, komponiert oder abstrahiert.

### Kursmodule & Lektionsübersicht
- **Section 1: Go Fundamentals**
  - Installation & Setup
  - Goroutines & Channels

## Objektorientierte Programmierung (OOP) im Detail

- **Klassen / Objekte / Instanzen / Konstruktoren / Kapselung / Vererbung / Polymorphie / Abstraktion / Schnittstellen / Verträge / Komposition**
- **Support:** `struct + interface (no classes/inheritance)`
- **Native Unterschiede & Einschränkungen:** Go intentionally omits classes, constructors, and classical inheritance. Instead it uses `struct` types, `NewX(...)` factory functions, exported/unexported identifiers (capitalization for encapsulation), implicit `interface` satisfaction (duck typing), and struct embedding (composition over inheritance).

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

## Kommentierte ausführbare Beispiele
```go
package main
import "fmt"
func main() {
    fmt.Println("Hello Go!")
}
```

## Häufige Fehler & wie man sie vermeidet
- **Grundlagen überspringen:** Code in **Go (Golang)** zu kopieren, ohne Ablauf und Typen zu verstehen, führt zu Fehlern.
- **Fehlende Fehlerbehandlung:** Ungeprüfte Eingaben oder Null-Werte verursachen stille Bugs.
- **Zu frühe Abstraktion:** Überkomplexer Code erschwert Wartung und Lesbarkeit.
- **Sicherheit vernachlässigen:** Ungeprüfte Eingaben oder feste Secrets schaffen Schwachstellen.
- **Randfälle vergessen:** Teste stets leere Daten, Grenzwerte und große Eingaben.

## Übungen mit Lösungen

### Übung 1
Schreibe ein kurzes, kommentiertes Beispiel für den Kernablauf von **Go (Golang)** inklusive Eingabeprüfung und Ausgabe.

<details><summary><strong>Lösung 1</strong></summary>

```go
package main
import "fmt"
func main() {
    fmt.Println("Hello Go!")
}
```
</details>

### Übung 2
Refaktoriere einen monolithischen Block in **Go (Golang)** in zwei klare Einheiten (Logik und Ausgabe) mit Fehlerbehandlung.

<details><summary><strong>Lösung 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Zusammenfassung & Kernpunkte
Du hast nun einen vollständigen Offline-Leitfaden für **Go (Golang)** (Main Programming Languages): Lernziele, Konzepte von leicht bis schwer, kommentierte Beispiele, häufige Fehler und Übungen mit Lösungen.
