# React Native — Vollständiger eigenständiger Leitfaden

> Eigenständige Offline-Referenz — keine externe Website nötig.

## Lernziele
- Architektur, Syntax und Denkmodell von **React Native** von Grund auf verstehen.
- Systematisch von Grundlagen zu mittleren Mustern und fortgeschrittenen Produktionstechniken aufsteigen.
- Sauberen, kommentierten Code eigenständig schreiben, debuggen und refaktorieren.
- Typische Fehler, Randfälle sowie Leistungs- und Sicherheitsabwägungen erkennen.
- Wissen direkt anhand praktischer Übungen mit Musterlösungen festigen.

## Konzepte: Vom Anfänger bis zum Fortgeschrittenen

### Anfängerniveau
- Einrichtung, Umgebung und Grundbegriffe in **React Native**.
- Grundbausteine: Eingaben, Ausgaben, Zustand, Datenstrukturen und Kontrollfluss.
- Fehlermeldungen richtig lesen und Verhalten Schritt für Schritt prüfen.

### Mittelstufe
- Modulares Design: klare Trennung von Verantwortlichkeiten und Wiederverwendung.
- Fehlerbehandlung, Validierung, Tests und nachvollziehbare Zustandsänderungen.
- Arbeit mit realen Daten, Konfiguration und asynchronen Abläufen.

### Fortgeschrittenenniveau
- Performance-Optimierung, Ressourceneffizienz und Skalierbarkeit in **React Native**.
- Sicherheitshärtung, Beobachtbarkeit, Wartbarkeit und Produktionsreife.
- Architektur-Kompromisse: wann man vereinfacht, komponiert oder abstrahiert.

### Kursmodule & Lektionsübersicht
- **Section 1: React Native Core**
  - Installation & Setup
  - Core Components & Flexbox Layout

## Objektorientierte Programmierung (OOP) im Detail

- **Klassen / Objekte / Instanzen / Konstruktoren / Kapselung / Vererbung / Polymorphie / Abstraktion / Schnittstellen / Verträge / Komposition**
- **Support:** `full structural class OOP (compile-time types)`
- **Native Unterschiede & Einschränkungen:** TypeScript adds `interface`, `abstract`, `public`/`private`/`protected`, and generics on top of JavaScript. Types and interfaces are **erased at runtime** (structural typing), unlike nominal runtime types in Java/C#.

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

## Kommentierte ausführbare Beispiele
```javascript
import { Text, View } from "react-native";
console.log("React Native Ready!");
```

## Häufige Fehler & wie man sie vermeidet
- **Grundlagen überspringen:** Code in **React Native** zu kopieren, ohne Ablauf und Typen zu verstehen, führt zu Fehlern.
- **Fehlende Fehlerbehandlung:** Ungeprüfte Eingaben oder Null-Werte verursachen stille Bugs.
- **Zu frühe Abstraktion:** Überkomplexer Code erschwert Wartung und Lesbarkeit.
- **Sicherheit vernachlässigen:** Ungeprüfte Eingaben oder feste Secrets schaffen Schwachstellen.
- **Randfälle vergessen:** Teste stets leere Daten, Grenzwerte und große Eingaben.

## Übungen mit Lösungen

### Übung 1
Schreibe ein kurzes, kommentiertes Beispiel für den Kernablauf von **React Native** inklusive Eingabeprüfung und Ausgabe.

<details><summary><strong>Lösung 1</strong></summary>

```typescript
import { Text, View } from "react-native";
console.log("React Native Ready!");
```
</details>

### Übung 2
Refaktoriere einen monolithischen Block in **React Native** in zwei klare Einheiten (Logik und Ausgabe) mit Fehlerbehandlung.

<details><summary><strong>Lösung 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Zusammenfassung & Kernpunkte
Du hast nun einen vollständigen Offline-Leitfaden für **React Native** (Learn Mobile Apps Development): Lernziele, Konzepte von leicht bis schwer, kommentierte Beispiele, häufige Fehler und Übungen mit Lösungen.
