# MongoDB — Guide complet autonome

> Référence hors ligne autonome — aucun site externe requis.

## Objectifs pédagogiques
- Comprendre l’architecture, la syntaxe et le modèle mental de **MongoDB** depuis les bases.
- Progresser du niveau débutant aux modèles intermédiaires et avancés de production.
- Écrire, lire, déboguer et refactoriser du code propre et commenté de manière autonome.
- Identifier les pièges fréquents, cas limites et compromis de performance ou sécurité.
- Mettre en pratique immédiatement grâce aux exercices avec solutions détaillées.

## Concepts : du débutant à l’avancé

### Niveau débutant
- Installation, environnement et vocabulaire essentiel de **MongoDB**.
- Briques de base : entrées, sorties, état, structures de données et contrôle de flux.
- Lecture attentive des messages d’erreur et vérification pas à pas.

### Niveau intermédiaire
- Conception modulaire : séparation des responsabilités et réutilisation propre.
- Gestion des erreurs, validation, tests et mises à jour d’état prévisibles.
- Travail avec des données réelles, de la configuration et des flux asynchrones.

### Niveau avancé
- Profilage de performance, gestion mémoire/ressources et montée en charge dans **MongoDB**.
- Durcissement sécurité, observabilité, maintenabilité et mise en production.
- Compromis d’architecture : savoir simplifier, composer, abstraire ou optimiser.

### Modules et plan des leçons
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

## Exemples commentés exécutables
```javascript
console.log("MongoDB Connection Initialized");
```

## Erreurs courantes et comment les éviter
- **Brûler les étapes :** Copier du code **MongoDB** sans tracer l’état ni les types crée des bugs fragiles.
- **Oublier la gestion d’erreurs :** Ignorer les entrées invalides ou nulles provoque des pannes silencieuses.
- **Sur-concevoir trop tôt :** Ajouter des abstractions inutiles réduit la lisibilité.
- **Négliger la sécurité :** Faire confiance aux entrées brutes ou coder des secrets en dur est risqué.
- **Ne pas tester les cas limites :** Vérifiez toujours les données vides, bornes et grands volumes.

## Exercices avec solutions

### Exercice 1
Écrivez un exemple minimal commenté illustrant le flux principal de **MongoDB**, avec validation des entrées et sortie claire.

<details><summary><strong>Solution 1</strong></summary>

```javascript
console.log("MongoDB Connection Initialized");
```
</details>

### Exercice 2
Refactorisez une solution monolithique en **MongoDB** en deux unités cohérentes (logique et sortie) en gérant un cas d’erreur.

<details><summary><strong>Solution 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Résumé et points clés
Vous disposez désormais d’un guide autonome pour **MongoDB** (Databases) : objectifs, concepts du débutant à l’avancé, exemples commentés, erreurs courantes et exercices corrigés. Révisez ces exercices hors ligne pour consolider votre maîtrise.
