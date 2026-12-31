# AWS Cloud Practitioner — Vollständiger eigenständiger Leitfaden

> Eigenständige Offline-Referenz — keine externe Website nötig.

## Lernziele
- Architektur, Syntax und Denkmodell von **AWS Cloud Practitioner** von Grund auf verstehen.
- Systematisch von Grundlagen zu mittleren Mustern und fortgeschrittenen Produktionstechniken aufsteigen.
- Sauberen, kommentierten Code eigenständig schreiben, debuggen und refaktorieren.
- Typische Fehler, Randfälle sowie Leistungs- und Sicherheitsabwägungen erkennen.
- Wissen direkt anhand praktischer Übungen mit Musterlösungen festigen.

## Konzepte: Vom Anfänger bis zum Fortgeschrittenen

### Anfängerniveau
- Einrichtung, Umgebung und Grundbegriffe in **AWS Cloud Practitioner**.
- Grundbausteine: Eingaben, Ausgaben, Zustand, Datenstrukturen und Kontrollfluss.
- Fehlermeldungen richtig lesen und Verhalten Schritt für Schritt prüfen.

### Mittelstufe
- Modulares Design: klare Trennung von Verantwortlichkeiten und Wiederverwendung.
- Fehlerbehandlung, Validierung, Tests und nachvollziehbare Zustandsänderungen.
- Arbeit mit realen Daten, Konfiguration und asynchronen Abläufen.

### Fortgeschrittenenniveau
- Performance-Optimierung, Ressourceneffizienz und Skalierbarkeit in **AWS Cloud Practitioner**.
- Sicherheitshärtung, Beobachtbarkeit, Wartbarkeit und Produktionsreife.
- Architektur-Kompromisse: wann man vereinfacht, komponiert oder abstrahiert.

### Kursmodule & Lektionsübersicht
- **Module 1: Cloud Concepts & IAM Security**
  - Installation & Setup
  - Cloud Computing Economics & Shared Responsibility Model
  - Identity & Access Management (IAM Users, Groups, Roles)
  - AWS Global Infrastructure (Regions, AZs, Edge Locations)
  - AWS Billing & Cost Management (Budgets, Cost Explorer)
- **Module 2: Compute, Storage & Networking**
  - Amazon EC2 & Elastic Block Store (EBS)
  - Amazon S3 Storage Classes & Bucket Policies
  - Virtual Private Cloud (VPC), Subnets & Security Groups
  - Managed Databases (RDS, DynamoDB, ElastiCache)
  - Load Balancing & Auto Scaling (ALB & ASG)
- **Module 3: Serverless & Architectural Framework**
  - Serverless Computing (AWS Lambda & API Gateway)
  - Content Delivery & DNS (CloudFront & Route 53)
  - AWS Monitoring & Auditing (CloudWatch & CloudTrail)
  - AWS Well-Architected Framework Pillars
  - AWS Cloud Practitioner Capstone Exam Prep

## Kommentierte ausführbare Beispiele
```bash
aws sts get-caller-identity
```

## Häufige Fehler & wie man sie vermeidet
- **Grundlagen überspringen:** Code in **AWS Cloud Practitioner** zu kopieren, ohne Ablauf und Typen zu verstehen, führt zu Fehlern.
- **Fehlende Fehlerbehandlung:** Ungeprüfte Eingaben oder Null-Werte verursachen stille Bugs.
- **Zu frühe Abstraktion:** Überkomplexer Code erschwert Wartung und Lesbarkeit.
- **Sicherheit vernachlässigen:** Ungeprüfte Eingaben oder feste Secrets schaffen Schwachstellen.
- **Randfälle vergessen:** Teste stets leere Daten, Grenzwerte und große Eingaben.

## Übungen mit Lösungen

### Übung 1
Schreibe ein kurzes, kommentiertes Beispiel für den Kernablauf von **AWS Cloud Practitioner** inklusive Eingabeprüfung und Ausgabe.

<details><summary><strong>Lösung 1</strong></summary>

```bash
aws sts get-caller-identity
```
</details>

### Übung 2
Refaktoriere einen monolithischen Block in **AWS Cloud Practitioner** in zwei klare Einheiten (Logik und Ausgabe) mit Fehlerbehandlung.

<details><summary><strong>Lösung 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Zusammenfassung & Kernpunkte
Du hast nun einen vollständigen Offline-Leitfaden für **AWS Cloud Practitioner** (Cloud Computing): Lernziele, Konzepte von leicht bis schwer, kommentierte Beispiele, häufige Fehler und Übungen mit Lösungen.
