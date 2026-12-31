# Express.js — Guide complet autonome

> Référence hors ligne autonome — aucun site externe requis.

## Objectifs pédagogiques
- Comprendre l’architecture, la syntaxe et le modèle mental de **Express.js** depuis les bases.
- Progresser du niveau débutant aux modèles intermédiaires et avancés de production.
- Écrire, lire, déboguer et refactoriser du code propre et commenté de manière autonome.
- Identifier les pièges fréquents, cas limites et compromis de performance ou sécurité.
- Mettre en pratique immédiatement grâce aux exercices avec solutions détaillées.

## Concepts : du débutant à l’avancé

### Niveau débutant
- Installation, environnement et vocabulaire essentiel de **Express.js**.
- Briques de base : entrées, sorties, état, structures de données et contrôle de flux.
- Lecture attentive des messages d’erreur et vérification pas à pas.

### Niveau intermédiaire
- Conception modulaire : séparation des responsabilités et réutilisation propre.
- Gestion des erreurs, validation, tests et mises à jour d’état prévisibles.
- Travail avec des données réelles, de la configuration et des flux asynchrones.

### Niveau avancé
- Profilage de performance, gestion mémoire/ressources et montée en charge dans **Express.js**.
- Durcissement sécurité, observabilité, maintenabilité et mise en production.
- Compromis d’architecture : savoir simplifier, composer, abstraire ou optimiser.

### Modules et plan des leçons
- **Section 1: Express Core**
  - Installation & Setup
  - Middleware Pipeline & REST Routes

## Programmation Orientée Objet (POO) en détail

- **Classes / Objets / Instances / Constructeurs / Encapsulation / Héritage / Polymorphisme / Abstraction / Interfaces / Contrats / Composition**
- **Support:** `prototype-based with ES6 class syntax`
- **Différences natives et limites:** JavaScript is prototype-based; `class` is syntactic sugar over prototypes. It has no native `interface` or `abstract` keywords (use TypeScript or runtime checks). True encapsulation is supported with `#private` fields.

```javascript
class Person {
  #name; // True private field (encapsulation)
  constructor(name) { this.#name = name; } // Constructor
  get name() { return this.#name; }
  greet() { return `Hi, I'm ${this.#name}`; }
}

class Student extends Person { // Inheritance
  constructor(name, track) {
    super(name);
    this.track = track;
  }
  greet() { return `${super.greet()} studying ${this.track}`; } // Polymorphism
}

class Course { // Composition
  constructor(title, member) {
    this.title = title;
    this.member = member;
  }
  intro() { return `[${this.title}] ${this.member.greet()}`; }
}

console.log(new Course("JS ES6+", new Student("Alex", "JavaScript")).intro());
```

## Exemples commentés exécutables
```javascript
const express = require("express");
const app = express();
console.log("Express Ready!");
```

## Erreurs courantes et comment les éviter
- **Brûler les étapes :** Copier du code **Express.js** sans tracer l’état ni les types crée des bugs fragiles.
- **Oublier la gestion d’erreurs :** Ignorer les entrées invalides ou nulles provoque des pannes silencieuses.
- **Sur-concevoir trop tôt :** Ajouter des abstractions inutiles réduit la lisibilité.
- **Négliger la sécurité :** Faire confiance aux entrées brutes ou coder des secrets en dur est risqué.
- **Ne pas tester les cas limites :** Vérifiez toujours les données vides, bornes et grands volumes.

## Exercices avec solutions

### Exercice 1
Écrivez un exemple minimal commenté illustrant le flux principal de **Express.js**, avec validation des entrées et sortie claire.

<details><summary><strong>Solution 1</strong></summary>

```javascript
const express = require("express");
const app = express();
console.log("Express Ready!");
```
</details>

### Exercice 2
Refactorisez une solution monolithique en **Express.js** en deux unités cohérentes (logique et sortie) en gérant un cas d’erreur.

<details><summary><strong>Solution 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Résumé et points clés
Vous disposez désormais d’un guide autonome pour **Express.js** (Main Back-End Frameworks) : objectifs, concepts du débutant à l’avancé, exemples commentés, erreurs courantes et exercices corrigés. Révisez ces exercices hors ligne pour consolider votre maîtrise.
