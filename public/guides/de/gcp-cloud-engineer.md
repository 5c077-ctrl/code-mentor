# GCP Cloud Engineer — Vollständiger eigenständiger Leitfaden

> Eigenständige Offline-Referenz — keine externe Website nötig.

## Lernziele
- Architektur, Syntax und Denkmodell von **GCP Cloud Engineer** von Grund auf verstehen.
- Systematisch von Grundlagen zu mittleren Mustern und fortgeschrittenen Produktionstechniken aufsteigen.
- Sauberen, kommentierten Code eigenständig schreiben, debuggen und refaktorieren.
- Typische Fehler, Randfälle sowie Leistungs- und Sicherheitsabwägungen erkennen.
- Wissen direkt anhand praktischer Übungen mit Musterlösungen festigen.

## Konzepte: Vom Anfänger bis zum Fortgeschrittenen

### Anfängerniveau
- Einrichtung, Umgebung und Grundbegriffe in **GCP Cloud Engineer**.
- Grundbausteine: Eingaben, Ausgaben, Zustand, Datenstrukturen und Kontrollfluss.
- Fehlermeldungen richtig lesen und Verhalten Schritt für Schritt prüfen.

### Mittelstufe
- Modulares Design: klare Trennung von Verantwortlichkeiten und Wiederverwendung.
- Fehlerbehandlung, Validierung, Tests und nachvollziehbare Zustandsänderungen.
- Arbeit mit realen Daten, Konfiguration und asynchronen Abläufen.

### Fortgeschrittenenniveau
- Performance-Optimierung, Ressourceneffizienz und Skalierbarkeit in **GCP Cloud Engineer**.
- Sicherheitshärtung, Beobachtbarkeit, Wartbarkeit und Produktionsreife.
- Architektur-Kompromisse: wann man vereinfacht, komponiert oder abstrahiert.

### Kursmodule & Lektionsübersicht
- **Module 1: GCP Resource Hierarchy & IAM**
  - Installation & Setup
  - GCP Resource Hierarchy (Organization, Folders, Projects)
  - GCP IAM Roles (Primitive, Predefined, Custom)
  - Service Accounts & Key Management
  - Google Cloud Console & Cloud Shell Integration
- **Module 2: Compute Engine, Cloud Run & Storage**
  - Google Compute Engine (GCE Virtual Machines)
  - Google Cloud Run (Serverless Container Platform)
  - Google Cloud Storage (GCS Buckets & Lifecycle)
  - Google Kubernetes Engine (GKE Autopilot)
  - VPC Networks, Subnets & Cloud Armor Firewall
- **Module 3: BigQuery, Monitoring & Certification Prep**
  - BigQuery Data Warehouse & SQL Analytics
  - Google Cloud Operations Suite (Cloud Logging & Monitoring)
  - Cloud Pub/Sub & Cloud Functions
  - Terraform Infrastructure as Code for GCP
  - GCP Associate Cloud Engineer Capstone Exam Prep

## Kommentierte ausführbare Beispiele
```bash
gcloud config list
gcloud auth list
```

## Häufige Fehler & wie man sie vermeidet
- **Grundlagen überspringen:** Code in **GCP Cloud Engineer** zu kopieren, ohne Ablauf und Typen zu verstehen, führt zu Fehlern.
- **Fehlende Fehlerbehandlung:** Ungeprüfte Eingaben oder Null-Werte verursachen stille Bugs.
- **Zu frühe Abstraktion:** Überkomplexer Code erschwert Wartung und Lesbarkeit.
- **Sicherheit vernachlässigen:** Ungeprüfte Eingaben oder feste Secrets schaffen Schwachstellen.
- **Randfälle vergessen:** Teste stets leere Daten, Grenzwerte und große Eingaben.

## Übungen mit Lösungen

### Übung 1
Schreibe ein kurzes, kommentiertes Beispiel für den Kernablauf von **GCP Cloud Engineer** inklusive Eingabeprüfung und Ausgabe.

<details><summary><strong>Lösung 1</strong></summary>

```bash
gcloud config list
gcloud auth list
```
</details>

### Übung 2
Refaktoriere einen monolithischen Block in **GCP Cloud Engineer** in zwei klare Einheiten (Logik und Ausgabe) mit Fehlerbehandlung.

<details><summary><strong>Lösung 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Zusammenfassung & Kernpunkte
Du hast nun einen vollständigen Offline-Leitfaden für **GCP Cloud Engineer** (Cloud Computing): Lernziele, Konzepte von leicht bis schwer, kommentierte Beispiele, häufige Fehler und Übungen mit Lösungen.
