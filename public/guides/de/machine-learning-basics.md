# Machine Learning Basics — Vollständiger eigenständiger Leitfaden

> Eigenständige Offline-Referenz — keine externe Website nötig.

## Lernziele
- Architektur, Syntax und Denkmodell von **Machine Learning Basics** von Grund auf verstehen.
- Systematisch von Grundlagen zu mittleren Mustern und fortgeschrittenen Produktionstechniken aufsteigen.
- Sauberen, kommentierten Code eigenständig schreiben, debuggen und refaktorieren.
- Typische Fehler, Randfälle sowie Leistungs- und Sicherheitsabwägungen erkennen.
- Wissen direkt anhand praktischer Übungen mit Musterlösungen festigen.

## Konzepte: Vom Anfänger bis zum Fortgeschrittenen

### Anfängerniveau
- Einrichtung, Umgebung und Grundbegriffe in **Machine Learning Basics**.
- Grundbausteine: Eingaben, Ausgaben, Zustand, Datenstrukturen und Kontrollfluss.
- Fehlermeldungen richtig lesen und Verhalten Schritt für Schritt prüfen.

### Mittelstufe
- Modulares Design: klare Trennung von Verantwortlichkeiten und Wiederverwendung.
- Fehlerbehandlung, Validierung, Tests und nachvollziehbare Zustandsänderungen.
- Arbeit mit realen Daten, Konfiguration und asynchronen Abläufen.

### Fortgeschrittenenniveau
- Performance-Optimierung, Ressourceneffizienz und Skalierbarkeit in **Machine Learning Basics**.
- Sicherheitshärtung, Beobachtbarkeit, Wartbarkeit und Produktionsreife.
- Architektur-Kompromisse: wann man vereinfacht, komponiert oder abstrahiert.

### Kursmodule & Lektionsübersicht
- **Module 1: Supervised Learning & Regression**
  - Installation & Setup
  - Supervised vs Unsupervised vs Reinforcement Learning
  - Linear Regression (`LinearRegression`)
  - Logistic Regression for Classification
  - Train-Test Split & Cross-Validation (`train_test_split`)
- **Module 2: Tree-Based Models & Clustering**
  - Decision Trees (`DecisionTreeClassifier`)
  - Random Forests & Ensemble Learning (`RandomForestClassifier`)
  - K-Means Clustering (`KMeans`)
  - Dimensionality Reduction with PCA (`PCA`)
  - Hyperparameter Tuning with GridSearchCV
- **Module 3: Model Evaluation & Metrics**
  - Classification Metrics (Precision, Recall, F1-Score)
  - Confusion Matrix & ROC-AUC Curves
  - Handling Imbalanced Datasets (SMOTE & Class Weights)
  - Saving & Loading Models (`joblib`, `pickle`)
  - Machine Learning Capstone: Predictive Customer Churn System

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
import sklearn
print("Scikit-Learn Version:", sklearn.__version__)
```

## Häufige Fehler & wie man sie vermeidet
- **Grundlagen überspringen:** Code in **Machine Learning Basics** zu kopieren, ohne Ablauf und Typen zu verstehen, führt zu Fehlern.
- **Fehlende Fehlerbehandlung:** Ungeprüfte Eingaben oder Null-Werte verursachen stille Bugs.
- **Zu frühe Abstraktion:** Überkomplexer Code erschwert Wartung und Lesbarkeit.
- **Sicherheit vernachlässigen:** Ungeprüfte Eingaben oder feste Secrets schaffen Schwachstellen.
- **Randfälle vergessen:** Teste stets leere Daten, Grenzwerte und große Eingaben.

## Übungen mit Lösungen

### Übung 1
Schreibe ein kurzes, kommentiertes Beispiel für den Kernablauf von **Machine Learning Basics** inklusive Eingabeprüfung und Ausgabe.

<details><summary><strong>Lösung 1</strong></summary>

```python
import sklearn
print("Scikit-Learn Version:", sklearn.__version__)
```
</details>

### Übung 2
Refaktoriere einen monolithischen Block in **Machine Learning Basics** in zwei klare Einheiten (Logik und Ausgabe) mit Fehlerbehandlung.

<details><summary><strong>Lösung 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Zusammenfassung & Kernpunkte
Du hast nun einen vollständigen Offline-Leitfaden für **Machine Learning Basics** (AI & Machine Learning): Lernziele, Konzepte von leicht bis schwer, kommentierte Beispiele, häufige Fehler und Übungen mit Lösungen.
