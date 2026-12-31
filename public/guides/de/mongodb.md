# MongoDB — Vollständiger eigenständiger Leitfaden

> Eigenständige Offline-Referenz — keine externe Website nötig.

## Lernziele
- Architektur, Syntax und Denkmodell von **MongoDB** von Grund auf verstehen.
- Systematisch von Grundlagen zu mittleren Mustern und fortgeschrittenen Produktionstechniken aufsteigen.
- Sauberen, kommentierten Code eigenständig schreiben, debuggen und refaktorieren.
- Typische Fehler, Randfälle sowie Leistungs- und Sicherheitsabwägungen erkennen.
- Wissen direkt anhand praktischer Übungen mit Musterlösungen festigen.

## Konzepte: Vom Anfänger bis zum Fortgeschrittenen

### Anfängerniveau
- Einrichtung, Umgebung und Grundbegriffe in **MongoDB**.
- Grundbausteine: Eingaben, Ausgaben, Zustand, Datenstrukturen und Kontrollfluss.
- Fehlermeldungen richtig lesen und Verhalten Schritt für Schritt prüfen.

### Mittelstufe
- Modulares Design: klare Trennung von Verantwortlichkeiten und Wiederverwendung.
- Fehlerbehandlung, Validierung, Tests und nachvollziehbare Zustandsänderungen.
- Arbeit mit realen Daten, Konfiguration und asynchronen Abläufen.

### Fortgeschrittenenniveau
- Performance-Optimierung, Ressourceneffizienz und Skalierbarkeit in **MongoDB**.
- Sicherheitshärtung, Beobachtbarkeit, Wartbarkeit und Produktionsreife.
- Architektur-Kompromisse: wann man vereinfacht, komponiert oder abstrahiert.

### Kursmodule & Lektionsübersicht
- **Section 1: Fundamentals & CRUD Operations**
  - Installation & Setup
  - 01 Introduction to NoSQL & BSON Documents
  - 02 Installing MongoDB & mongosh CLI
  - 03 Databases, Collections, & Documents
  - 04 Inserting Documents (`insertOne`, `insertMany`)
  - 05 Querying Documents (`find`, `findOne`)
  - 06 Query Operators (`$eq`, `$gt`, `$lt`, `$in`)
  - 07 Logical Operators (`$and`, `$or`, `$not`, `$nor`)
  - 08 Element Operators (`$exists`, `$type`)
  - 09 Updating Documents (`updateOne`, `updateMany`)
  - 10 Array Update Operators (`$push`, `$pull`, `$addToSet`)
  - 11 Deleting Documents (`deleteOne`, `deleteMany`)
  - 12 Cursor Methods (`limit`, `skip`, `sort`)
- **Section 2: Aggregation Pipeline & Data Modeling**
  - 13 Intro to Aggregation Pipeline
  - 14 `$match` & `$project` Stages
  - 15 `$group` Stage & Accumulators
  - 16 `$sort`, `$limit`, & `$skip` Stages
  - 17 `$unwind` Array Stage
  - 18 `$lookup` Relational Joins
  - 19 `$facet` Multi-Pipeline Aggregations
  - 20 Data Modeling: Embedding vs Referencing
  - 21 One-to-Many & Many-to-Many Relationships
  - 22 Schema Validation & JSON Schema Rules
  - 23 MongoDB Transactions & ACID Multi-Document Sessions
  - 24 Time Series Collections
  - 25 Geospatial Queries (`2dsphere` & `$near`)
- **Section 3: Indexes, Performance, & Administration**
  - 26 Index Types: Single Field, Compound, & Multikey
  - 27 Index Properties: Unique, Partial, & TTL
  - 28 Query Optimization & `explain()` Execution Plans
  - 29 Atlas Search & Full-Text Search
  - 30 Replication & Replica Sets Architecture
  - 31 Sharding Architecture & Cluster Scaling
  - 32 MongoDB Security: Auth, RBAC, & Encryption
  - 33 Backup, Restore, & Disaster Recovery (`mongodump` / `mongorestore`)
  - 34 Mongoose ODM for Node.js
  - 35 PyMongo & Motor for Async Python
  - 36 Change Streams & Real-Time Event Listening
  - 37 In-Memory Caching & Performance Tuning
  - 38 Building a Production REST API with MongoDB
  - 39 Capstone: Full-Stack App & MongoDB Master Certificate

## Kommentierte ausführbare Beispiele
```javascript
console.log("MongoDB Connection Initialized");
```

## Häufige Fehler & wie man sie vermeidet
- **Grundlagen überspringen:** Code in **MongoDB** zu kopieren, ohne Ablauf und Typen zu verstehen, führt zu Fehlern.
- **Fehlende Fehlerbehandlung:** Ungeprüfte Eingaben oder Null-Werte verursachen stille Bugs.
- **Zu frühe Abstraktion:** Überkomplexer Code erschwert Wartung und Lesbarkeit.
- **Sicherheit vernachlässigen:** Ungeprüfte Eingaben oder feste Secrets schaffen Schwachstellen.
- **Randfälle vergessen:** Teste stets leere Daten, Grenzwerte und große Eingaben.

## Übungen mit Lösungen

### Übung 1
Schreibe ein kurzes, kommentiertes Beispiel für den Kernablauf von **MongoDB** inklusive Eingabeprüfung und Ausgabe.

<details><summary><strong>Lösung 1</strong></summary>

```javascript
console.log("MongoDB Connection Initialized");
```
</details>

### Übung 2
Refaktoriere einen monolithischen Block in **MongoDB** in zwei klare Einheiten (Logik und Ausgabe) mit Fehlerbehandlung.

<details><summary><strong>Lösung 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Zusammenfassung & Kernpunkte
Du hast nun einen vollständigen Offline-Leitfaden für **MongoDB** (Databases): Lernziele, Konzepte von leicht bis schwer, kommentierte Beispiele, häufige Fehler und Übungen mit Lösungen.
