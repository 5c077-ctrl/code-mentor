# C Language — Vollständiger eigenständiger Leitfaden

> Eigenständige Offline-Referenz — keine externe Website nötig.

## Lernziele
- Architektur, Syntax und Denkmodell von **C Language** von Grund auf verstehen.
- Systematisch von Grundlagen zu mittleren Mustern und fortgeschrittenen Produktionstechniken aufsteigen.
- Sauberen, kommentierten Code eigenständig schreiben, debuggen und refaktorieren.
- Typische Fehler, Randfälle sowie Leistungs- und Sicherheitsabwägungen erkennen.
- Wissen direkt anhand praktischer Übungen mit Musterlösungen festigen.

## Konzepte: Vom Anfänger bis zum Fortgeschrittenen

### Anfängerniveau
- Einrichtung, Umgebung und Grundbegriffe in **C Language**.
- Grundbausteine: Eingaben, Ausgaben, Zustand, Datenstrukturen und Kontrollfluss.
- Fehlermeldungen richtig lesen und Verhalten Schritt für Schritt prüfen.

### Mittelstufe
- Modulares Design: klare Trennung von Verantwortlichkeiten und Wiederverwendung.
- Fehlerbehandlung, Validierung, Tests und nachvollziehbare Zustandsänderungen.
- Arbeit mit realen Daten, Konfiguration und asynchronen Abläufen.

### Fortgeschrittenenniveau
- Performance-Optimierung, Ressourceneffizienz und Skalierbarkeit in **C Language**.
- Sicherheitshärtung, Beobachtbarkeit, Wartbarkeit und Produktionsreife.
- Architektur-Kompromisse: wann man vereinfacht, komponiert oder abstrahiert.

### Kursmodule & Lektionsübersicht
- **Section 1: C Programming Core**
  - Installation & Setup
  - Dynamic Memory: malloc, free, & realloc

## Objektorientierte Programmierung (OOP) im Detail

- **Klassen / Objekte / Instanzen / Konstruktoren / Kapselung / Vererbung / Polymorphie / Abstraktion / Schnittstellen / Verträge / Komposition**
- **Support:** `simulated (procedural — no native OOP)`
- **Native Unterschiede & Einschränkungen:** C lacks native classes, constructors, access modifiers, inheritance, polymorphism, and interfaces. You emulate them using `struct` (data), opaque pointers in headers (encapsulation), init/destroy functions (constructors/destructors), function pointer tables / vtables (polymorphism/interfaces), and struct embedding (composition).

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

## Kommentierte ausführbare Beispiele
```c
#include <stdio.h>
int main() {
    printf("Hello C!\n");
    return 0;
}
```

## Häufige Fehler & wie man sie vermeidet
- **Grundlagen überspringen:** Code in **C Language** zu kopieren, ohne Ablauf und Typen zu verstehen, führt zu Fehlern.
- **Fehlende Fehlerbehandlung:** Ungeprüfte Eingaben oder Null-Werte verursachen stille Bugs.
- **Zu frühe Abstraktion:** Überkomplexer Code erschwert Wartung und Lesbarkeit.
- **Sicherheit vernachlässigen:** Ungeprüfte Eingaben oder feste Secrets schaffen Schwachstellen.
- **Randfälle vergessen:** Teste stets leere Daten, Grenzwerte und große Eingaben.

## Übungen mit Lösungen

### Übung 1
Schreibe ein kurzes, kommentiertes Beispiel für den Kernablauf von **C Language** inklusive Eingabeprüfung und Ausgabe.

<details><summary><strong>Lösung 1</strong></summary>

```c
#include <stdio.h>
int main() {
    printf("Hello C!\n");
    return 0;
}
```
</details>

### Übung 2
Refaktoriere einen monolithischen Block in **C Language** in zwei klare Einheiten (Logik und Ausgabe) mit Fehlerbehandlung.

<details><summary><strong>Lösung 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Zusammenfassung & Kernpunkte
Du hast nun einen vollständigen Offline-Leitfaden für **C Language** (Main Programming Languages): Lernziele, Konzepte von leicht bis schwer, kommentierte Beispiele, häufige Fehler und Übungen mit Lösungen.
