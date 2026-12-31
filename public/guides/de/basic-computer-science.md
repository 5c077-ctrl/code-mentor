# Basic Computer Science — Vollständiger eigenständiger Leitfaden

> Eigenständige Offline-Referenz — keine externe Website nötig.

## Lernziele
- Architektur, Syntax und Denkmodell von **Basic Computer Science** von Grund auf verstehen.
- Systematisch von Grundlagen zu mittleren Mustern und fortgeschrittenen Produktionstechniken aufsteigen.
- Sauberen, kommentierten Code eigenständig schreiben, debuggen und refaktorieren.
- Typische Fehler, Randfälle sowie Leistungs- und Sicherheitsabwägungen erkennen.
- Wissen direkt anhand praktischer Übungen mit Musterlösungen festigen.

## Konzepte: Vom Anfänger bis zum Fortgeschrittenen

### Anfängerniveau
- Einrichtung, Umgebung und Grundbegriffe in **Basic Computer Science**.
- Grundbausteine: Eingaben, Ausgaben, Zustand, Datenstrukturen und Kontrollfluss.
- Fehlermeldungen richtig lesen und Verhalten Schritt für Schritt prüfen.

### Mittelstufe
- Modulares Design: klare Trennung von Verantwortlichkeiten und Wiederverwendung.
- Fehlerbehandlung, Validierung, Tests und nachvollziehbare Zustandsänderungen.
- Arbeit mit realen Daten, Konfiguration und asynchronen Abläufen.

### Fortgeschrittenenniveau
- Performance-Optimierung, Ressourceneffizienz und Skalierbarkeit in **Basic Computer Science**.
- Sicherheitshärtung, Beobachtbarkeit, Wartbarkeit und Produktionsreife.
- Architektur-Kompromisse: wann man vereinfacht, komponiert oder abstrahiert.

### Kursmodule & Lektionsübersicht
- **Section 1: Computer Science Foundations**
  - Installation & Setup
  - Binary & Number Systems
  - Boolean Logic & Truth Tables
  - Logic Gates & Circuit Design
  - Data Representation: ASCII & Unicode
  - Floating Point Arithmetic (IEEE 754)
  - Algorithm Complexity & Big O Notation
  - Arrays & Memory Allocation
  - Linked Lists (Singly & Doubly)
  - Stacks & Queues
  - Hash Tables & Hash Functions
  - Recursion & Call Stack
  - Linear Search vs Binary Search
  - Bubble Sort & Insertion Sort
  - Merge Sort & Quick Sort
  - Trees & Binary Search Trees (BST)
  - Graph Theory Basics
  - Graph Traversals: BFS & DFS
  - Dijkstra's Shortest Path Algorithm
  - Greedy Algorithms
  - Dynamic Programming & Memoization
  - Compiler & Interpreter Pipeline
  - Memory Management: Heap vs Stack
  - Garbage Collection Mechanisms
  - Operating System Concurrency & Threads
  - Mutexes, Semaphores, & Deadlocks
  - Database Normalization & ACID Properties
  - Cryptography & Hashing (RSA, AES, SHA-256)
  - P vs NP Complexity Classes

## Kommentierte ausführbare Beispiele
```python
print(bin(42))
```

## Häufige Fehler & wie man sie vermeidet
- **Grundlagen überspringen:** Code in **Basic Computer Science** zu kopieren, ohne Ablauf und Typen zu verstehen, führt zu Fehlern.
- **Fehlende Fehlerbehandlung:** Ungeprüfte Eingaben oder Null-Werte verursachen stille Bugs.
- **Zu frühe Abstraktion:** Überkomplexer Code erschwert Wartung und Lesbarkeit.
- **Sicherheit vernachlässigen:** Ungeprüfte Eingaben oder feste Secrets schaffen Schwachstellen.
- **Randfälle vergessen:** Teste stets leere Daten, Grenzwerte und große Eingaben.

## Übungen mit Lösungen

### Übung 1
Schreibe ein kurzes, kommentiertes Beispiel für den Kernablauf von **Basic Computer Science** inklusive Eingabeprüfung und Ausgabe.

<details><summary><strong>Lösung 1</strong></summary>

```python
print(bin(42))
```
</details>

### Übung 2
Refaktoriere einen monolithischen Block in **Basic Computer Science** in zwei klare Einheiten (Logik und Ausgabe) mit Fehlerbehandlung.

<details><summary><strong>Lösung 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Zusammenfassung & Kernpunkte
Du hast nun einen vollständigen Offline-Leitfaden für **Basic Computer Science** (Basics): Lernziele, Konzepte von leicht bis schwer, kommentierte Beispiele, häufige Fehler und Übungen mit Lösungen.
