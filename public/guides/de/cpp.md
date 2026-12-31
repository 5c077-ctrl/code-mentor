# C++ — Vollständiger eigenständiger Leitfaden

> Eigenständige Offline-Referenz — keine externe Website nötig.

## Lernziele
- Architektur, Syntax und Denkmodell von **C++** von Grund auf verstehen.
- Systematisch von Grundlagen zu mittleren Mustern und fortgeschrittenen Produktionstechniken aufsteigen.
- Sauberen, kommentierten Code eigenständig schreiben, debuggen und refaktorieren.
- Typische Fehler, Randfälle sowie Leistungs- und Sicherheitsabwägungen erkennen.
- Wissen direkt anhand praktischer Übungen mit Musterlösungen festigen.

## Konzepte: Vom Anfänger bis zum Fortgeschrittenen

### Anfängerniveau
- Einrichtung, Umgebung und Grundbegriffe in **C++**.
- Grundbausteine: Eingaben, Ausgaben, Zustand, Datenstrukturen und Kontrollfluss.
- Fehlermeldungen richtig lesen und Verhalten Schritt für Schritt prüfen.

### Mittelstufe
- Modulares Design: klare Trennung von Verantwortlichkeiten und Wiederverwendung.
- Fehlerbehandlung, Validierung, Tests und nachvollziehbare Zustandsänderungen.
- Arbeit mit realen Daten, Konfiguration und asynchronen Abläufen.

### Fortgeschrittenenniveau
- Performance-Optimierung, Ressourceneffizienz und Skalierbarkeit in **C++**.
- Sicherheitshärtung, Beobachtbarkeit, Wartbarkeit und Produktionsreife.
- Architektur-Kompromisse: wann man vereinfacht, komponiert oder abstrahiert.

### Kursmodule & Lektionsübersicht
- **Section 1: C++ Essentials**
  - Installation & Setup
  - Pointers, References, & Memory
  - C++ Classes, Constructors, & RAII
  - C++ Standard Template Library (STL)

## Objektorientierte Programmierung (OOP) im Detail

- **Klassen / Objekte / Instanzen / Konstruktoren / Kapselung / Vererbung / Polymorphie / Abstraktion / Schnittstellen / Verträge / Komposition**
- **Support:** `full (multi-paradigm)`
- **Native Unterschiede & Einschränkungen:** C++ has no native `interface` keyword; interfaces are modeled as pure abstract classes (all pure virtual methods `= 0` and virtual destructor). Supports multiple inheritance (requires `virtual` inheritance to avoid diamond duplicates) and deterministic destructors (RAII).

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

## Kommentierte ausführbare Beispiele
```cpp
#include <iostream>
int main() {
    std::cout << "Hello C++!" << std::endl;
    return 0;
}
```

## Häufige Fehler & wie man sie vermeidet
- **Grundlagen überspringen:** Code in **C++** zu kopieren, ohne Ablauf und Typen zu verstehen, führt zu Fehlern.
- **Fehlende Fehlerbehandlung:** Ungeprüfte Eingaben oder Null-Werte verursachen stille Bugs.
- **Zu frühe Abstraktion:** Überkomplexer Code erschwert Wartung und Lesbarkeit.
- **Sicherheit vernachlässigen:** Ungeprüfte Eingaben oder feste Secrets schaffen Schwachstellen.
- **Randfälle vergessen:** Teste stets leere Daten, Grenzwerte und große Eingaben.

## Übungen mit Lösungen

### Übung 1
Schreibe ein kurzes, kommentiertes Beispiel für den Kernablauf von **C++** inklusive Eingabeprüfung und Ausgabe.

<details><summary><strong>Lösung 1</strong></summary>

```cpp
#include <iostream>
int main() {
    std::cout << "Hello C++!" << std::endl;
    return 0;
}
```
</details>

### Übung 2
Refaktoriere einen monolithischen Block in **C++** in zwei klare Einheiten (Logik und Ausgabe) mit Fehlerbehandlung.

<details><summary><strong>Lösung 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Zusammenfassung & Kernpunkte
Du hast nun einen vollständigen Offline-Leitfaden für **C++** (Main Programming Languages): Lernziele, Konzepte von leicht bis schwer, kommentierte Beispiele, häufige Fehler und Übungen mit Lösungen.
