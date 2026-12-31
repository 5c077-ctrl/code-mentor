# Python for Data Science — Vollständiger eigenständiger Leitfaden

> Eigenständige Offline-Referenz — keine externe Website nötig.

## Lernziele
- Architektur, Syntax und Denkmodell von **Python for Data Science** von Grund auf verstehen.
- Systematisch von Grundlagen zu mittleren Mustern und fortgeschrittenen Produktionstechniken aufsteigen.
- Sauberen, kommentierten Code eigenständig schreiben, debuggen und refaktorieren.
- Typische Fehler, Randfälle sowie Leistungs- und Sicherheitsabwägungen erkennen.
- Wissen direkt anhand praktischer Übungen mit Musterlösungen festigen.

## Konzepte: Vom Anfänger bis zum Fortgeschrittenen

### Anfängerniveau
- Einrichtung, Umgebung und Grundbegriffe in **Python for Data Science**.
- Grundbausteine: Eingaben, Ausgaben, Zustand, Datenstrukturen und Kontrollfluss.
- Fehlermeldungen richtig lesen und Verhalten Schritt für Schritt prüfen.

### Mittelstufe
- Modulares Design: klare Trennung von Verantwortlichkeiten und Wiederverwendung.
- Fehlerbehandlung, Validierung, Tests und nachvollziehbare Zustandsänderungen.
- Arbeit mit realen Daten, Konfiguration und asynchronen Abläufen.

### Fortgeschrittenenniveau
- Performance-Optimierung, Ressourceneffizienz und Skalierbarkeit in **Python for Data Science**.
- Sicherheitshärtung, Beobachtbarkeit, Wartbarkeit und Produktionsreife.
- Architektur-Kompromisse: wann man vereinfacht, komponiert oder abstrahiert.

### Kursmodule & Lektionsübersicht
- **Module 1: Scientific Computing with NumPy**
  - Installation & Setup
  - NumPy N-Dimensional Arrays (`np.array`)
  - Vectorized Operations & Broadcasting
  - Array Slicing, Reshaping & Indexing
  - Linear Algebra & Statistics in NumPy
- **Module 2: Data Manipulation with Pandas**
  - Pandas Series & DataFrames
  - Data Ingestion & Selection (`read_csv`, `.loc`, `.iloc`)
  - Data Cleaning & Missing Value Handling (`dropna`, `fillna`)
  - Grouping & Aggregations (`groupby`, `pivot_table`)
  - Merging & Joining DataFrames (`merge`, `concat`)
- **Module 3: Visualization & Exploratory Analysis**
  - Data Visualization with Matplotlib
  - Statistical Plots with Seaborn (`sns.heatmap`, `sns.boxplot`)
  - Feature Engineering & One-Hot Encoding
  - Exploratory Data Analysis (EDA) Workflow
  - Data Science Capstone: End-to-End Housing Market Analysis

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

## Vollständige Notizen zu KI & Machine Learning

### 1. Grundlagen des Machine Learning
- **Paradigmen:** Überwachtes Lernen (Klassifikation, Regression), unüberwachtes Lernen (Clustering) und Reinforcement Learning.
- **Workflow:** Daten → Bereinigung & Features → Train/Val/Test-Split → Training → Evaluation (Precision, Recall, F1, RMSE) → Monitoring.
- **Generalisierung:** **Overfitting** (Regularisierung, Dropout, Cross-Validation) und **Underfitting** vermeiden.

### 2. Neuronale Netze & Deep Learning
- **Grundlagen:** Neuronen mit Aktivierungen (`ReLU`, `GELU`, `Sigmoid`, `Softmax`).
- **Training:** Forward Pass → Loss → **Backpropagation** → Optimierer (`SGD`, `AdamW`).
- **Architekturen:** MLP, CNN, RNN/LSTM und **Transformer** (Self-Attention).

### 3. Große Sprachmodelle (LLMs)
- **Funktionsweise:** Tokenisierung → **Embeddings** → Transformer-Schichten zur Next-Token-Vorhersage.
- **Lebenszyklus:** Pretraining → Fine-Tuning → Alignment (RLHF / DPO).
- **Steuerung:** `temperature`, `top_p`, System-Prompt, **Kontextfenster**; **Halluzinationen** beachten.

### 4. Prompt Engineering
- **Techniken:** **Zero-shot**, **Few-shot**, **Chain-of-Thought** und **strukturierte Ausgaben** (JSON).
- **Qualität:** Komplexe Aufgaben zerlegen, klare Grenzen setzen und systematisch testen.

### 5. Retrieval-Augmented Generation (RAG)
- **Pipeline:** **Chunking** → **Embeddings** → Vektordatenbank (+ BM25) → Top-k-Abruf → fundierte Antwort mit **Quellenangaben**.
- **Fehlerquellen:** Schlechtes Chunking, fehlender Kontext, Prompt Injection in abgerufenen Dokumenten.

### 6. KI-Ethik, Sicherheit & verantwortungsvoller Einsatz
- **Bias & Fairness**, **Datenschutz (PII)**, **Transparenz**, **Urheberrecht**, **Energieverbrauch** und **menschliche Kontrolle**.

## Kommentierte ausführbare Beispiele
```python
import numpy as np
print("NumPy Version:", np.__version__)
```

## Häufige Fehler & wie man sie vermeidet
- **Grundlagen überspringen:** Code in **Python for Data Science** zu kopieren, ohne Ablauf und Typen zu verstehen, führt zu Fehlern.
- **Fehlende Fehlerbehandlung:** Ungeprüfte Eingaben oder Null-Werte verursachen stille Bugs.
- **Zu frühe Abstraktion:** Überkomplexer Code erschwert Wartung und Lesbarkeit.
- **Sicherheit vernachlässigen:** Ungeprüfte Eingaben oder feste Secrets schaffen Schwachstellen.
- **Randfälle vergessen:** Teste stets leere Daten, Grenzwerte und große Eingaben.

## Übungen mit Lösungen

### Übung 1
Schreibe ein kurzes, kommentiertes Beispiel für den Kernablauf von **Python for Data Science** inklusive Eingabeprüfung und Ausgabe.

<details><summary><strong>Lösung 1</strong></summary>

```python
import numpy as np
print("NumPy Version:", np.__version__)
```
</details>

### Übung 2
Refaktoriere einen monolithischen Block in **Python for Data Science** in zwei klare Einheiten (Logik und Ausgabe) mit Fehlerbehandlung.

<details><summary><strong>Lösung 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Zusammenfassung & Kernpunkte
Du hast nun einen vollständigen Offline-Leitfaden für **Python for Data Science** (AI & Machine Learning): Lernziele, Konzepte von leicht bis schwer, kommentierte Beispiele, häufige Fehler und Übungen mit Lösungen.
