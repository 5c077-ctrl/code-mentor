# Express.js — Vollständiger eigenständiger Leitfaden

> Eigenständige Offline-Referenz — keine externe Website nötig.

## Lernziele
- Architektur, Syntax und Denkmodell von **Express.js** von Grund auf verstehen.
- Systematisch von Grundlagen zu mittleren Mustern und fortgeschrittenen Produktionstechniken aufsteigen.
- Sauberen, kommentierten Code eigenständig schreiben, debuggen und refaktorieren.
- Typische Fehler, Randfälle sowie Leistungs- und Sicherheitsabwägungen erkennen.
- Wissen direkt anhand praktischer Übungen mit Musterlösungen festigen.

## Konzepte: Vom Anfänger bis zum Fortgeschrittenen

### Anfängerniveau
- Einrichtung, Umgebung und Grundbegriffe in **Express.js**.
- Grundbausteine: Eingaben, Ausgaben, Zustand, Datenstrukturen und Kontrollfluss.
- Fehlermeldungen richtig lesen und Verhalten Schritt für Schritt prüfen.

### Mittelstufe
- Modulares Design: klare Trennung von Verantwortlichkeiten und Wiederverwendung.
- Fehlerbehandlung, Validierung, Tests und nachvollziehbare Zustandsänderungen.
- Arbeit mit realen Daten, Konfiguration und asynchronen Abläufen.

### Fortgeschrittenenniveau
- Performance-Optimierung, Ressourceneffizienz und Skalierbarkeit in **Express.js**.
- Sicherheitshärtung, Beobachtbarkeit, Wartbarkeit und Produktionsreife.
- Architektur-Kompromisse: wann man vereinfacht, komponiert oder abstrahiert.

### Kursmodule & Lektionsübersicht
- **Section 1: Express Core**
  - Installation & Setup
  - Middleware Pipeline & REST Routes

## Objektorientierte Programmierung (OOP) im Detail

- **Klassen / Objekte / Instanzen / Konstruktoren / Kapselung / Vererbung / Polymorphie / Abstraktion / Schnittstellen / Verträge / Komposition**
- **Support:** `prototype-based with ES6 class syntax`
- **Native Unterschiede & Einschränkungen:** JavaScript is prototype-based; `class` is syntactic sugar over prototypes. It has no native `interface` or `abstract` keywords (use TypeScript or runtime checks). True encapsulation is supported with `#private` fields.

```javascript
class Person {
  #name; // True private field (encapsulation)
  constructor(name) { this.#name = name; } // Constructor
  get name() { return this.#name; }
  greet() { return `Hi, I'm ${this.#name}`; }
}

class Student extends Person { // Inheritance
  constructor(name, track) {
    super(name);
    this.track = track;
  }
  greet() { return `${super.greet()} studying ${this.track}`; } // Polymorphism
}

class Course { // Composition
  constructor(title, member) {
    this.title = title;
    this.member = member;
  }
  intro() { return `[${this.title}] ${this.member.greet()}`; }
}

console.log(new Course("JS ES6+", new Student("Alex", "JavaScript")).intro());
```

## Kommentierte ausführbare Beispiele
```javascript
const express = require("express");
const app = express();
console.log("Express Ready!");
```

## Häufige Fehler & wie man sie vermeidet
- **Grundlagen überspringen:** Code in **Express.js** zu kopieren, ohne Ablauf und Typen zu verstehen, führt zu Fehlern.
- **Fehlende Fehlerbehandlung:** Ungeprüfte Eingaben oder Null-Werte verursachen stille Bugs.
- **Zu frühe Abstraktion:** Überkomplexer Code erschwert Wartung und Lesbarkeit.
- **Sicherheit vernachlässigen:** Ungeprüfte Eingaben oder feste Secrets schaffen Schwachstellen.
- **Randfälle vergessen:** Teste stets leere Daten, Grenzwerte und große Eingaben.

## Übungen mit Lösungen

### Übung 1
Schreibe ein kurzes, kommentiertes Beispiel für den Kernablauf von **Express.js** inklusive Eingabeprüfung und Ausgabe.

<details><summary><strong>Lösung 1</strong></summary>

```javascript
const express = require("express");
const app = express();
console.log("Express Ready!");
```
</details>

### Übung 2
Refaktoriere einen monolithischen Block in **Express.js** in zwei klare Einheiten (Logik und Ausgabe) mit Fehlerbehandlung.

<details><summary><strong>Lösung 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Zusammenfassung & Kernpunkte
Du hast nun einen vollständigen Offline-Leitfaden für **Express.js** (Main Back-End Frameworks): Lernziele, Konzepte von leicht bis schwer, kommentierte Beispiele, häufige Fehler und Übungen mit Lösungen.
