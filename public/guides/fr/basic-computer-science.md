# Basic Computer Science — Guide complet autonome

> Référence hors ligne autonome — aucun site externe requis.

## Objectifs pédagogiques
- Comprendre l’architecture, la syntaxe et le modèle mental de **Basic Computer Science** depuis les bases.
- Progresser du niveau débutant aux modèles intermédiaires et avancés de production.
- Écrire, lire, déboguer et refactoriser du code propre et commenté de manière autonome.
- Identifier les pièges fréquents, cas limites et compromis de performance ou sécurité.
- Mettre en pratique immédiatement grâce aux exercices avec solutions détaillées.

## Concepts : du débutant à l’avancé

### Niveau débutant
- Installation, environnement et vocabulaire essentiel de **Basic Computer Science**.
- Briques de base : entrées, sorties, état, structures de données et contrôle de flux.
- Lecture attentive des messages d’erreur et vérification pas à pas.

### Niveau intermédiaire
- Conception modulaire : séparation des responsabilités et réutilisation propre.
- Gestion des erreurs, validation, tests et mises à jour d’état prévisibles.
- Travail avec des données réelles, de la configuration et des flux asynchrones.

### Niveau avancé
- Profilage de performance, gestion mémoire/ressources et montée en charge dans **Basic Computer Science**.
- Durcissement sécurité, observabilité, maintenabilité et mise en production.
- Compromis d’architecture : savoir simplifier, composer, abstraire ou optimiser.

### Modules et plan des leçons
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

## Exemples commentés exécutables
```python
print(bin(42))
```

## Erreurs courantes et comment les éviter
- **Brûler les étapes :** Copier du code **Basic Computer Science** sans tracer l’état ni les types crée des bugs fragiles.
- **Oublier la gestion d’erreurs :** Ignorer les entrées invalides ou nulles provoque des pannes silencieuses.
- **Sur-concevoir trop tôt :** Ajouter des abstractions inutiles réduit la lisibilité.
- **Négliger la sécurité :** Faire confiance aux entrées brutes ou coder des secrets en dur est risqué.
- **Ne pas tester les cas limites :** Vérifiez toujours les données vides, bornes et grands volumes.

## Exercices avec solutions

### Exercice 1
Écrivez un exemple minimal commenté illustrant le flux principal de **Basic Computer Science**, avec validation des entrées et sortie claire.

<details><summary><strong>Solution 1</strong></summary>

```python
print(bin(42))
```
</details>

### Exercice 2
Refactorisez une solution monolithique en **Basic Computer Science** en deux unités cohérentes (logique et sortie) en gérant un cas d’erreur.

<details><summary><strong>Solution 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Résumé et points clés
Vous disposez désormais d’un guide autonome pour **Basic Computer Science** (Basics) : objectifs, concepts du débutant à l’avancé, exemples commentés, erreurs courantes et exercices corrigés. Révisez ces exercices hors ligne pour consolider votre maîtrise.
