# Java — Guide complet autonome

> Référence hors ligne autonome — aucun site externe requis.

## Objectifs pédagogiques
- Comprendre l’architecture, la syntaxe et le modèle mental de **Java** depuis les bases.
- Progresser du niveau débutant aux modèles intermédiaires et avancés de production.
- Écrire, lire, déboguer et refactoriser du code propre et commenté de manière autonome.
- Identifier les pièges fréquents, cas limites et compromis de performance ou sécurité.
- Mettre en pratique immédiatement grâce aux exercices avec solutions détaillées.

## Concepts : du débutant à l’avancé

### Niveau débutant
- Installation, environnement et vocabulaire essentiel de **Java**.
- Briques de base : entrées, sorties, état, structures de données et contrôle de flux.
- Lecture attentive des messages d’erreur et vérification pas à pas.

### Niveau intermédiaire
- Conception modulaire : séparation des responsabilités et réutilisation propre.
- Gestion des erreurs, validation, tests et mises à jour d’état prévisibles.
- Travail avec des données réelles, de la configuration et des flux asynchrones.

### Niveau avancé
- Profilage de performance, gestion mémoire/ressources et montée en charge dans **Java**.
- Durcissement sécurité, observabilité, maintenabilité et mise en production.
- Compromis d’architecture : savoir simplifier, composer, abstraire ou optimiser.

### Modules et plan des leçons
- **Section 1: Java Basics & Syntax**
  - Installation & Setup
  - Java Data Types & Variables
  - Java Classes, Methods, & OOP
  - Java Collections (List, Set, Map)
  - Java Streams API & Lambdas

## Programmation Orientée Objet (POO) en détail

- **Classes / Objets / Instances / Constructeurs / Encapsulation / Héritage / Polymorphisme / Abstraction / Interfaces / Contrats / Composition**
- **Support:** `full (class-based OOP)`
- **Différences natives et limites:** Java does not support multiple class inheritance (prevents diamond ambiguity); instead a class can implement multiple `interface` contracts. Primitive types exist alongside objects.

```java
interface Greeter { // Interface
    String greet();
}

abstract class Person { // Abstraction
    private final String name; // Encapsulation
    public Person(String name) { this.name = name; } // Constructor
    public String getName() { return name; }
    public abstract String role();
}

class Student extends Person implements Greeter { // Inheritance
    private final String track;
    public Student(String name, String track) {
        super(name);
        this.track = track;
    }
    @Override public String role() { return "Learner"; } // Polymorphism
    @Override public String greet() { return "Hi, I'm " + getName() + " (" + track + ")"; }
}

class Course { // Composition
    private final Greeter lead;
    public Course(Greeter lead) { this.lead = lead; }
    public void welcome() { System.out.println(lead.greet()); }
}

public class Main {
    public static void main(String[] args) {
        new Course(new Student("Alex", "Java")).welcome();
    }
}
```

## Exemples commentés exécutables
```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello Java!");
    }
}
```

## Erreurs courantes et comment les éviter
- **Brûler les étapes :** Copier du code **Java** sans tracer l’état ni les types crée des bugs fragiles.
- **Oublier la gestion d’erreurs :** Ignorer les entrées invalides ou nulles provoque des pannes silencieuses.
- **Sur-concevoir trop tôt :** Ajouter des abstractions inutiles réduit la lisibilité.
- **Négliger la sécurité :** Faire confiance aux entrées brutes ou coder des secrets en dur est risqué.
- **Ne pas tester les cas limites :** Vérifiez toujours les données vides, bornes et grands volumes.

## Exercices avec solutions

### Exercice 1
Écrivez un exemple minimal commenté illustrant le flux principal de **Java**, avec validation des entrées et sortie claire.

<details><summary><strong>Solution 1</strong></summary>

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello Java!");
    }
}
```
</details>

### Exercice 2
Refactorisez une solution monolithique en **Java** en deux unités cohérentes (logique et sortie) en gérant un cas d’erreur.

<details><summary><strong>Solution 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Résumé et points clés
Vous disposez désormais d’un guide autonome pour **Java** (Main Programming Languages) : objectifs, concepts du débutant à l’avancé, exemples commentés, erreurs courantes et exercices corrigés. Révisez ces exercices hors ligne pour consolider votre maîtrise.
