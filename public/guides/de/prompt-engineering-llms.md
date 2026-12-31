# Prompt Engineering & LLMs — Vollständiger eigenständiger Leitfaden

> Eigenständige Offline-Referenz — keine externe Website nötig.

## Lernziele
- Architektur, Syntax und Denkmodell von **Prompt Engineering & LLMs** von Grund auf verstehen.
- Systematisch von Grundlagen zu mittleren Mustern und fortgeschrittenen Produktionstechniken aufsteigen.
- Sauberen, kommentierten Code eigenständig schreiben, debuggen und refaktorieren.
- Typische Fehler, Randfälle sowie Leistungs- und Sicherheitsabwägungen erkennen.
- Wissen direkt anhand praktischer Übungen mit Musterlösungen festigen.

## Konzepte: Vom Anfänger bis zum Fortgeschrittenen

### Anfängerniveau
- Einrichtung, Umgebung und Grundbegriffe in **Prompt Engineering & LLMs**.
- Grundbausteine: Eingaben, Ausgaben, Zustand, Datenstrukturen und Kontrollfluss.
- Fehlermeldungen richtig lesen und Verhalten Schritt für Schritt prüfen.

### Mittelstufe
- Modulares Design: klare Trennung von Verantwortlichkeiten und Wiederverwendung.
- Fehlerbehandlung, Validierung, Tests und nachvollziehbare Zustandsänderungen.
- Arbeit mit realen Daten, Konfiguration und asynchronen Abläufen.

### Fortgeschrittenenniveau
- Performance-Optimierung, Ressourceneffizienz und Skalierbarkeit in **Prompt Engineering & LLMs**.
- Sicherheitshärtung, Beobachtbarkeit, Wartbarkeit und Produktionsreife.
- Architektur-Kompromisse: wann man vereinfacht, komponiert oder abstrahiert.

### Kursmodule & Lektionsübersicht
- **Module 1: Prompt Techniques & Architecture**
  - Installation & Setup
  - Zero-Shot vs Few-Shot Prompting
  - Chain-of-Thought (CoT) & Reasoning Prompts
  - System Prompts & Persona Instruction
  - Structuring JSON & XML Output from LLMs
- **Module 2: RAG (Retrieval-Augmented Generation)**
  - Understanding RAG Architecture
  - Vector Embeddings & Vector Databases (Chroma, Pinecone)
  - Document Chunking & Text Splitting Strategies
  - Building RAG with LangChain & LlamaIndex
  - Evaluating RAG Hallucinations & Faithfulness
- **Module 3: Autonomous AI Agents & Production LLMs**
  - Autonomous AI Agents & Tool Calling (Function Calling)
  - ReAct Pattern (Reasoning + Acting Loops)
  - Preventing Prompt Injection & Guardrails
  - LLM Cost Optimization & Caching
  - AI Masterclass Capstone: Autonomous Pair-Programming Agent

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
import os
print("API Key Configured:", bool(os.getenv("ANTHROPIC_API_KEY")))
```

## Häufige Fehler & wie man sie vermeidet
- **Grundlagen überspringen:** Code in **Prompt Engineering & LLMs** zu kopieren, ohne Ablauf und Typen zu verstehen, führt zu Fehlern.
- **Fehlende Fehlerbehandlung:** Ungeprüfte Eingaben oder Null-Werte verursachen stille Bugs.
- **Zu frühe Abstraktion:** Überkomplexer Code erschwert Wartung und Lesbarkeit.
- **Sicherheit vernachlässigen:** Ungeprüfte Eingaben oder feste Secrets schaffen Schwachstellen.
- **Randfälle vergessen:** Teste stets leere Daten, Grenzwerte und große Eingaben.

## Übungen mit Lösungen

### Übung 1
Schreibe ein kurzes, kommentiertes Beispiel für den Kernablauf von **Prompt Engineering & LLMs** inklusive Eingabeprüfung und Ausgabe.

<details><summary><strong>Lösung 1</strong></summary>

```python
import os
print("API Key Configured:", bool(os.getenv("ANTHROPIC_API_KEY")))
```
</details>

### Übung 2
Refaktoriere einen monolithischen Block in **Prompt Engineering & LLMs** in zwei klare Einheiten (Logik und Ausgabe) mit Fehlerbehandlung.

<details><summary><strong>Lösung 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Zusammenfassung & Kernpunkte
Du hast nun einen vollständigen Offline-Leitfaden für **Prompt Engineering & LLMs** (AI & Machine Learning): Lernziele, Konzepte von leicht bis schwer, kommentierte Beispiele, häufige Fehler und Übungen mit Lösungen.
