# Python — Vollständiger eigenständiger Leitfaden

> Eigenständige Offline-Referenz — keine externe Website nötig.

## Lernziele
- Architektur, Syntax und Denkmodell von **Python** von Grund auf verstehen.
- Systematisch von Grundlagen zu mittleren Mustern und fortgeschrittenen Produktionstechniken aufsteigen.
- Sauberen, kommentierten Code eigenständig schreiben, debuggen und refaktorieren.
- Typische Fehler, Randfälle sowie Leistungs- und Sicherheitsabwägungen erkennen.
- Wissen direkt anhand praktischer Übungen mit Musterlösungen festigen.

## Konzepte: Vom Anfänger bis zum Fortgeschrittenen

### Anfängerniveau
- Einrichtung, Umgebung und Grundbegriffe in **Python**.
- Grundbausteine: Eingaben, Ausgaben, Zustand, Datenstrukturen und Kontrollfluss.
- Fehlermeldungen richtig lesen und Verhalten Schritt für Schritt prüfen.

### Mittelstufe
- Modulares Design: klare Trennung von Verantwortlichkeiten und Wiederverwendung.
- Fehlerbehandlung, Validierung, Tests und nachvollziehbare Zustandsänderungen.
- Arbeit mit realen Daten, Konfiguration und asynchronen Abläufen.

### Fortgeschrittenenniveau
- Performance-Optimierung, Ressourceneffizienz und Skalierbarkeit in **Python**.
- Sicherheitshärtung, Beobachtbarkeit, Wartbarkeit und Produktionsreife.
- Architektur-Kompromisse: wann man vereinfacht, komponiert oder abstrahiert.

### Kursmodule & Lektionsübersicht
- **Section 1: Basics**
  - Installation & Setup
  - Getting started
  - Execute Python scripts
  - Variables and Types
  - Python Strings (With Examples)
  - Python String replace() Method
  - join() function in Python
  - String find() in Python
  - Python String split() Method
  - Generate Random Numbers in Python
  - How to read keyboard-input?
- **Section 2: Control Structure**
  - Conditional Branching (if, elif, else)
  - For Loops & Iteration
  - While Loops & Condition Checks
  - Loop Control: break & continue
  - Match Case Statements (Python 3.10+)
- **Section 3: Data and operations**
  - Numbers & Arithmetic Operators
  - Booleans & Logical Operators
  - Dictionaries & Key-Value Pairs
  - Tuples & Sets
  - Bitwise Operations in Python
- **Section 4: Functions**
  - Defining Functions & Return Values
  - Default & Keyword Arguments
  - Arbitrary Arguments (*args, **kwargs)
  - Lambda Functions & Higher-Order Functions
  - Decorators & Generators
- **Section 5: Lists**
  - List Creation & Indexing
  - List Slicing & Operations
  - List Methods (append, extend, pop, remove)
  - List Comprehensions
  - Sorting Lists & Custom Keys
- **Section 6: File Handling**
  - Opening & Reading Text Files
  - Writing & Appending to Files
  - Working with JSON Data
  - CSV File Operations
  - File Paths & OS File System (`os` & `pathlib`)
- **Section 7: Audio**
  - Audio Data Structures & Waveform Basics
  - Reading & Writing WAV Files (`wave` module)
  - Synthesizing Sine Wave Audio Tones
  - Audio Processing with Librosa & Pygame
  - Building a Python MP3 / WAV Audio Player
- **Section 8: OOP**
  - Classes, Objects, & `__init__` Constructor
  - Instance vs Class Attributes & Methods
  - Inheritance & `super()` Function
  - Encapsulation & Private Members
  - Polymorphism, Dunder Methods, & Abstract Classes

## Objektorientierte Programmierung (OOP) im Detail

- **Klassen / Objekte / Instanzen / Konstruktoren / Kapselung / Vererbung / Polymorphie / Abstraktion / Schnittstellen / Verträge / Komposition**
- **Support:** `full (multi-paradigm)`
- **Native Unterschiede & Einschränkungen:** Python has no enforced compile-time `private` access (uses `_protected` / `__name_mangling` conventions) and no native `interface` keyword (uses `abc.ABC` or `typing.Protocol`). Supports multiple inheritance (resolved via C3 MRO).

```python
from abc import ABC, abstractmethod

# Interface / Abstraction via ABC
class Greeter(ABC):
    @abstractmethod
    def greet(self) -> str:
        pass

# Encapsulation via private attribute convention + property
class Person:
    def __init__(self, name: str):  # Constructor
        self._name = name

    @property
    def name(self) -> str:
        return self._name

# Inheritance + Polymorphism
class Student(Person, Greeter):
    def __init__(self, name: str, track: str):
        super().__init__(name)
        self.track = track

    def greet(self) -> str:
        return f"Hi, I'm {self.name} studying {self.track}!"

# Composition: Course has-a Instructor/Student
class Course:
    def __init__(self, title: str, greeter: Greeter):
        self.title = title
        self.greeter = greeter

    def intro(self) -> str:
        return f"[{self.title}] {self.greeter.greet()}"

student = Student("Alex", "Python")  # Object / Instance
print(Course("Python 101", student).intro())
```

## Kommentierte ausführbare Beispiele
```python
print("Hello, Python!")
```

## Häufige Fehler & wie man sie vermeidet
- **Grundlagen überspringen:** Code in **Python** zu kopieren, ohne Ablauf und Typen zu verstehen, führt zu Fehlern.
- **Fehlende Fehlerbehandlung:** Ungeprüfte Eingaben oder Null-Werte verursachen stille Bugs.
- **Zu frühe Abstraktion:** Überkomplexer Code erschwert Wartung und Lesbarkeit.
- **Sicherheit vernachlässigen:** Ungeprüfte Eingaben oder feste Secrets schaffen Schwachstellen.
- **Randfälle vergessen:** Teste stets leere Daten, Grenzwerte und große Eingaben.

## Übungen mit Lösungen

### Übung 1
Schreibe ein kurzes, kommentiertes Beispiel für den Kernablauf von **Python** inklusive Eingabeprüfung und Ausgabe.

<details><summary><strong>Lösung 1</strong></summary>

```python
print("Hello, Python!")
```
</details>

### Übung 2
Refaktoriere einen monolithischen Block in **Python** in zwei klare Einheiten (Logik und Ausgabe) mit Fehlerbehandlung.

<details><summary><strong>Lösung 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Zusammenfassung & Kernpunkte
Du hast nun einen vollständigen Offline-Leitfaden für **Python** (Main Programming Languages): Lernziele, Konzepte von leicht bis schwer, kommentierte Beispiele, häufige Fehler und Übungen mit Lösungen.
