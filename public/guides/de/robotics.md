# Robotics Engineering & ROS 2 — Vollständiger eigenständiger Leitfaden

> Eigenständige Offline-Referenz — keine externe Website nötig.

## Lernziele
- Architektur, Syntax und Denkmodell von **Robotics Engineering & ROS 2** von Grund auf verstehen.
- Systematisch von Grundlagen zu mittleren Mustern und fortgeschrittenen Produktionstechniken aufsteigen.
- Sauberen, kommentierten Code eigenständig schreiben, debuggen und refaktorieren.
- Typische Fehler, Randfälle sowie Leistungs- und Sicherheitsabwägungen erkennen.
- Wissen direkt anhand praktischer Übungen mit Musterlösungen festigen.

## Konzepte: Vom Anfänger bis zum Fortgeschrittenen

### Anfängerniveau
- Einrichtung, Umgebung und Grundbegriffe in **Robotics Engineering & ROS 2**.
- Grundbausteine: Eingaben, Ausgaben, Zustand, Datenstrukturen und Kontrollfluss.
- Fehlermeldungen richtig lesen und Verhalten Schritt für Schritt prüfen.

### Mittelstufe
- Modulares Design: klare Trennung von Verantwortlichkeiten und Wiederverwendung.
- Fehlerbehandlung, Validierung, Tests und nachvollziehbare Zustandsänderungen.
- Arbeit mit realen Daten, Konfiguration und asynchronen Abläufen.

### Fortgeschrittenenniveau
- Performance-Optimierung, Ressourceneffizienz und Skalierbarkeit in **Robotics Engineering & ROS 2**.
- Sicherheitshärtung, Beobachtbarkeit, Wartbarkeit und Produktionsreife.
- Architektur-Kompromisse: wann man vereinfacht, komponiert oder abstrahiert.

### Kursmodule & Lektionsübersicht
- **Section 1: Complete Robotics Engineering & ROS 2 Masterclass**
  - 01. Foundations of Robotics Engineering
  - 02. Robot Kinematics: Forward & Inverse Kinematics
  - 03. Introduction to ROS 2 (Robot Operating System)
  - 04. ROS 2 Nodes, Topics, Publishers & Subscribers
  - 05. ROS 2 Custom Messages, Services & Actions
  - 06. Robot Modeling with URDF & Xacro
  - 07. Gazebo 3D Physics Simulator & Environment Setup
  - 08. Sensor Fusion: IMU, Lidar & Wheel Encoders
  - 09. Closed-Loop PID Control for Robotic Actuators
  - 10. OpenCV Computer Vision for Object Tracking
  - 11. SLAM (Simultaneous Localization and Mapping)
  - 12. Autonomous Path Planning with Nav2 Protocol
  - 13. Robotic Arm Trajectory Planning & MoveIt 2
  - 14. AI & Reinforcement Learning for Robot Control
  - 15. Deploying Autonomous Mobile Robots in Production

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
# Python Robotics System Monitor
class RobotState:
    def __init__(self, name):
        self.name = name
        self.battery_percent = 98.5
        self.is_armed = True
        
    def status_report(self):
        return f"Robot [{self.name}] Armed: {self.is_armed} | Battery: {self.battery_percent}%"

bot = RobotState("Rover-Alpha-01")
print(bot.status_report())
```

## Häufige Fehler & wie man sie vermeidet
- **Grundlagen überspringen:** Code in **Robotics Engineering & ROS 2** zu kopieren, ohne Ablauf und Typen zu verstehen, führt zu Fehlern.
- **Fehlende Fehlerbehandlung:** Ungeprüfte Eingaben oder Null-Werte verursachen stille Bugs.
- **Zu frühe Abstraktion:** Überkomplexer Code erschwert Wartung und Lesbarkeit.
- **Sicherheit vernachlässigen:** Ungeprüfte Eingaben oder feste Secrets schaffen Schwachstellen.
- **Randfälle vergessen:** Teste stets leere Daten, Grenzwerte und große Eingaben.

## Übungen mit Lösungen

### Übung 1
Schreibe ein kurzes, kommentiertes Beispiel für den Kernablauf von **Robotics Engineering & ROS 2** inklusive Eingabeprüfung und Ausgabe.

<details><summary><strong>Lösung 1</strong></summary>

```python
# Python Robotics System Monitor
class RobotState:
    def __init__(self, name):
        self.name = name
        self.battery_percent = 98.5
        self.is_armed = True
        
    def status_report(self):
        return f"Robot [{self.name}] Armed: {self.is_armed} | Battery: {self.battery_percent}%"

bot = RobotState("Rover-Alpha-01")
print(bot.status_report())
```
</details>

### Übung 2
Refaktoriere einen monolithischen Block in **Robotics Engineering & ROS 2** in zwei klare Einheiten (Logik und Ausgabe) mit Fehlerbehandlung.

<details><summary><strong>Lösung 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Zusammenfassung & Kernpunkte
Du hast nun einen vollständigen Offline-Leitfaden für **Robotics Engineering & ROS 2** (AI & Machine Learning): Lernziele, Konzepte von leicht bis schwer, kommentierte Beispiele, häufige Fehler und Übungen mit Lösungen.
