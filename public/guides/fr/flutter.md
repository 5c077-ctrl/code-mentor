# Flutter — Guide complet autonome

> Référence hors ligne autonome — aucun site externe requis.

## Objectifs pédagogiques
- Comprendre l’architecture, la syntaxe et le modèle mental de **Flutter** depuis les bases.
- Progresser du niveau débutant aux modèles intermédiaires et avancés de production.
- Écrire, lire, déboguer et refactoriser du code propre et commenté de manière autonome.
- Identifier les pièges fréquents, cas limites et compromis de performance ou sécurité.
- Mettre en pratique immédiatement grâce aux exercices avec solutions détaillées.

## Concepts : du débutant à l’avancé

### Niveau débutant
- Installation, environnement et vocabulaire essentiel de **Flutter**.
- Briques de base : entrées, sorties, état, structures de données et contrôle de flux.
- Lecture attentive des messages d’erreur et vérification pas à pas.

### Niveau intermédiaire
- Conception modulaire : séparation des responsabilités et réutilisation propre.
- Gestion des erreurs, validation, tests et mises à jour d’état prévisibles.
- Travail avec des données réelles, de la configuration et des flux asynchrones.

### Niveau avancé
- Profilage de performance, gestion mémoire/ressources et montée en charge dans **Flutter**.
- Durcissement sécurité, observabilité, maintenabilité et mise en production.
- Compromis d’architecture : savoir simplifier, composer, abstraire ou optimiser.

### Modules et plan des leçons
- **Section 1: Flutter & Dart Foundations**
  - Installation & Setup
  - Stateless vs Stateful Widgets

## Programmation Orientée Objet (POO) en détail

- **Classes / Objets / Instances / Constructeurs / Encapsulation / Héritage / Polymorphisme / Abstraction / Interfaces / Contrats / Composition**
- **Support:** `full (classes closed by default)`
- **Différences natives et limites:** Kotlin classes and methods are `final` by default (you must mark them `open` to inherit/override). Supports `interface` with default methods, `abstract class`, `data class`, and delegation (`by`) for effortless composition.

```kotlin
interface Greeter { fun greet(): String }

open class Person(val name: String) // Must be open for inheritance

class Student(name: String, private val track: String) : Person(name), Greeter {
    override fun greet() = "Hi, I'm $name ($track)"
}

class Course(private val greeter: Greeter) : Greeter by greeter // Composition via delegation

fun main() {
    println(Course(Student("Alex", "Kotlin")).greet())
}
```

## Exemples commentés exécutables
```dart
import "package:flutter/material.dart";
void main() => print("Flutter SDK Ready!");
```

## Erreurs courantes et comment les éviter
- **Brûler les étapes :** Copier du code **Flutter** sans tracer l’état ni les types crée des bugs fragiles.
- **Oublier la gestion d’erreurs :** Ignorer les entrées invalides ou nulles provoque des pannes silencieuses.
- **Sur-concevoir trop tôt :** Ajouter des abstractions inutiles réduit la lisibilité.
- **Négliger la sécurité :** Faire confiance aux entrées brutes ou coder des secrets en dur est risqué.
- **Ne pas tester les cas limites :** Vérifiez toujours les données vides, bornes et grands volumes.

## Exercices avec solutions

### Exercice 1
Écrivez un exemple minimal commenté illustrant le flux principal de **Flutter**, avec validation des entrées et sortie claire.

<details><summary><strong>Solution 1</strong></summary>

```kotlin
import "package:flutter/material.dart";
void main() => print("Flutter SDK Ready!");
```
</details>

### Exercice 2
Refactorisez une solution monolithique en **Flutter** en deux unités cohérentes (logique et sortie) en gérant un cas d’erreur.

<details><summary><strong>Solution 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Résumé et points clés
Vous disposez désormais d’un guide autonome pour **Flutter** (Learn Mobile Apps Development) : objectifs, concepts du débutant à l’avancé, exemples commentés, erreurs courantes et exercices corrigés. Révisez ces exercices hors ligne pour consolider votre maîtrise.
