# Cybersecurity Foundations — Vollständiger eigenständiger Leitfaden

> Eigenständige Offline-Referenz — keine externe Website nötig.

## Lernziele
- Architektur, Syntax und Denkmodell von **Cybersecurity Foundations** von Grund auf verstehen.
- Systematisch von Grundlagen zu mittleren Mustern und fortgeschrittenen Produktionstechniken aufsteigen.
- Sauberen, kommentierten Code eigenständig schreiben, debuggen und refaktorieren.
- Typische Fehler, Randfälle sowie Leistungs- und Sicherheitsabwägungen erkennen.
- Wissen direkt anhand praktischer Übungen mit Musterlösungen festigen.

## Konzepte: Vom Anfänger bis zum Fortgeschrittenen

### Anfängerniveau
- Einrichtung, Umgebung und Grundbegriffe in **Cybersecurity Foundations**.
- Grundbausteine: Eingaben, Ausgaben, Zustand, Datenstrukturen und Kontrollfluss.
- Fehlermeldungen richtig lesen und Verhalten Schritt für Schritt prüfen.

### Mittelstufe
- Modulares Design: klare Trennung von Verantwortlichkeiten und Wiederverwendung.
- Fehlerbehandlung, Validierung, Tests und nachvollziehbare Zustandsänderungen.
- Arbeit mit realen Daten, Konfiguration und asynchronen Abläufen.

### Fortgeschrittenenniveau
- Performance-Optimierung, Ressourceneffizienz und Skalierbarkeit in **Cybersecurity Foundations**.
- Sicherheitshärtung, Beobachtbarkeit, Wartbarkeit und Produktionsreife.
- Architektur-Kompromisse: wann man vereinfacht, komponiert oder abstrahiert.

### Kursmodule & Lektionsübersicht
- **Module 1: CIA Triad & Threat Modeling**
  - Installation & Setup
  - The CIA Triad (Confidentiality, Integrity, Availability)
  - Threat Modeling & STRIDE Framework
  - Symmetric vs Asymmetric Encryption (AES & RSA)
  - Cryptographic Hashes & Salted Password Storage
- **Module 2: Network Security & Protocols**
  - OSI Model & TCP/IP Protocol Stack
  - TLS/SSL Handshake & Public Key Infrastructure (PKI)
  - Common Ports & Protocols (22 SSH, 80 HTTP, 443 HTTPS, 3306 MySQL)
  - Firewalls & Intrusion Detection Systems (IDS/IPS)
  - Multi-Factor Authentication (MFA) & OAuth 2.0
- **Module 3: OS Hardening & Security Audits**
  - Linux Security Hardening (`chmod`, `sudoers`, SSH config)
  - Vulnerability Scanning with OpenVAS / Nessus
  - Security Logging & SIEM Centralization (ELK Stack)
  - Zero Trust Architecture Principles
  - Cybersecurity Foundations Capstone Audit

## Kommentierte ausführbare Beispiele
```bash
openssl rand -hex 16
```

## Häufige Fehler & wie man sie vermeidet
- **Grundlagen überspringen:** Code in **Cybersecurity Foundations** zu kopieren, ohne Ablauf und Typen zu verstehen, führt zu Fehlern.
- **Fehlende Fehlerbehandlung:** Ungeprüfte Eingaben oder Null-Werte verursachen stille Bugs.
- **Zu frühe Abstraktion:** Überkomplexer Code erschwert Wartung und Lesbarkeit.
- **Sicherheit vernachlässigen:** Ungeprüfte Eingaben oder feste Secrets schaffen Schwachstellen.
- **Randfälle vergessen:** Teste stets leere Daten, Grenzwerte und große Eingaben.

## Übungen mit Lösungen

### Übung 1
Schreibe ein kurzes, kommentiertes Beispiel für den Kernablauf von **Cybersecurity Foundations** inklusive Eingabeprüfung und Ausgabe.

<details><summary><strong>Lösung 1</strong></summary>

```bash
openssl rand -hex 16
```
</details>

### Übung 2
Refaktoriere einen monolithischen Block in **Cybersecurity Foundations** in zwei klare Einheiten (Logik und Ausgabe) mit Fehlerbehandlung.

<details><summary><strong>Lösung 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Zusammenfassung & Kernpunkte
Du hast nun einen vollständigen Offline-Leitfaden für **Cybersecurity Foundations** (Ethical Hacking): Lernziele, Konzepte von leicht bis schwer, kommentierte Beispiele, häufige Fehler und Übungen mit Lösungen.
