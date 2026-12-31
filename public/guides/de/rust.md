# Rust — Vollständiger eigenständiger Leitfaden

> Eigenständige Offline-Referenz — keine externe Website nötig.

## Lernziele
- Architektur, Syntax und Denkmodell von **Rust** von Grund auf verstehen.
- Systematisch von Grundlagen zu mittleren Mustern und fortgeschrittenen Produktionstechniken aufsteigen.
- Sauberen, kommentierten Code eigenständig schreiben, debuggen und refaktorieren.
- Typische Fehler, Randfälle sowie Leistungs- und Sicherheitsabwägungen erkennen.
- Wissen direkt anhand praktischer Übungen mit Musterlösungen festigen.

## Konzepte: Vom Anfänger bis zum Fortgeschrittenen

### Anfängerniveau
- Einrichtung, Umgebung und Grundbegriffe in **Rust**.
- Grundbausteine: Eingaben, Ausgaben, Zustand, Datenstrukturen und Kontrollfluss.
- Fehlermeldungen richtig lesen und Verhalten Schritt für Schritt prüfen.

### Mittelstufe
- Modulares Design: klare Trennung von Verantwortlichkeiten und Wiederverwendung.
- Fehlerbehandlung, Validierung, Tests und nachvollziehbare Zustandsänderungen.
- Arbeit mit realen Daten, Konfiguration und asynchronen Abläufen.

### Fortgeschrittenenniveau
- Performance-Optimierung, Ressourceneffizienz und Skalierbarkeit in **Rust**.
- Sicherheitshärtung, Beobachtbarkeit, Wartbarkeit und Produktionsreife.
- Architektur-Kompromisse: wann man vereinfacht, komponiert oder abstrahiert.

### Kursmodule & Lektionsübersicht
- **Section 1: Rust Core**
  - Installation & Setup
  - Rust Ownership & Borrowing

## Objektorientierte Programmierung (OOP) im Detail

- **Klassen / Objekte / Instanzen / Konstruktoren / Kapselung / Vererbung / Polymorphie / Abstraktion / Schnittstellen / Verträge / Komposition**
- **Support:** `struct + trait (no classes/inheritance)`
- **Native Unterschiede & Einschränkungen:** Rust has no classes or classical inheritance. It uses `struct`/`enum` for data, `impl` blocks with `new()` associated functions, module visibility (`pub`) for encapsulation, `trait` definitions for interfaces/abstraction, and generics or trait objects (`dyn Trait`) for polymorphism. Composition is the default.

```rust
trait Greeter { // Interface / Abstraction
    fn greet(&self) -> String;
}

struct Person { name: String } // Encapsulation (private by default)
impl Person {
    fn new(name: &str) -> Self { Self { name: name.to_string() } }
    fn name(&self) -> &str { &self.name }
}

struct Student { person: Person, track: String } // Composition
impl Greeter for Student { // Polymorphism via trait impl
    fn greet(&self) -> String {
        format!("Hi, I'm {} ({})", self.person.name(), self.track)
    }
}

fn introduce(g: &dyn Greeter) { println!("{}", g.greet()); }

fn main() {
    let s = Student { person: Person::new("Alex"), track: "Rust".into() };
    introduce(&s);
}
```

## Kommentierte ausführbare Beispiele
```rust
fn main() {
    println!("Hello Rust!");
}
```

## Häufige Fehler & wie man sie vermeidet
- **Grundlagen überspringen:** Code in **Rust** zu kopieren, ohne Ablauf und Typen zu verstehen, führt zu Fehlern.
- **Fehlende Fehlerbehandlung:** Ungeprüfte Eingaben oder Null-Werte verursachen stille Bugs.
- **Zu frühe Abstraktion:** Überkomplexer Code erschwert Wartung und Lesbarkeit.
- **Sicherheit vernachlässigen:** Ungeprüfte Eingaben oder feste Secrets schaffen Schwachstellen.
- **Randfälle vergessen:** Teste stets leere Daten, Grenzwerte und große Eingaben.

## Übungen mit Lösungen

### Übung 1
Schreibe ein kurzes, kommentiertes Beispiel für den Kernablauf von **Rust** inklusive Eingabeprüfung und Ausgabe.

<details><summary><strong>Lösung 1</strong></summary>

```rust
fn main() {
    println!("Hello Rust!");
}
```
</details>

### Übung 2
Refaktoriere einen monolithischen Block in **Rust** in zwei klare Einheiten (Logik und Ausgabe) mit Fehlerbehandlung.

<details><summary><strong>Lösung 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Zusammenfassung & Kernpunkte
Du hast nun einen vollständigen Offline-Leitfaden für **Rust** (Main Programming Languages): Lernziele, Konzepte von leicht bis schwer, kommentierte Beispiele, häufige Fehler und Übungen mit Lösungen.
