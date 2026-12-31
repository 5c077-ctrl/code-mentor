# Ruby on Rails — Guide complet autonome

> Référence hors ligne autonome — aucun site externe requis.

## Objectifs pédagogiques
- Comprendre l’architecture, la syntaxe et le modèle mental de **Ruby on Rails** depuis les bases.
- Progresser du niveau débutant aux modèles intermédiaires et avancés de production.
- Écrire, lire, déboguer et refactoriser du code propre et commenté de manière autonome.
- Identifier les pièges fréquents, cas limites et compromis de performance ou sécurité.
- Mettre en pratique immédiatement grâce aux exercices avec solutions détaillées.

## Concepts : du débutant à l’avancé

### Niveau débutant
- Installation, environnement et vocabulaire essentiel de **Ruby on Rails**.
- Briques de base : entrées, sorties, état, structures de données et contrôle de flux.
- Lecture attentive des messages d’erreur et vérification pas à pas.

### Niveau intermédiaire
- Conception modulaire : séparation des responsabilités et réutilisation propre.
- Gestion des erreurs, validation, tests et mises à jour d’état prévisibles.
- Travail avec des données réelles, de la configuration et des flux asynchrones.

### Niveau avancé
- Profilage de performance, gestion mémoire/ressources et montée en charge dans **Ruby on Rails**.
- Durcissement sécurité, observabilité, maintenabilité et mise en production.
- Compromis d’architecture : savoir simplifier, composer, abstraire ou optimiser.

### Modules et plan des leçons
- **Section 1: Rails Conventions**
  - Installation & Setup
  - Active Record & MVC Pattern

## Programmation Orientée Objet (POO) en détail

- **Classes / Objets / Instances / Constructeurs / Encapsulation / Héritage / Polymorphisme / Abstraction / Interfaces / Contrats / Composition**
- **Support:** `pure object-oriented (mixins)`
- **Différences natives et limites:** Everything in Ruby is an object. Ruby has single class inheritance and no `interface`/`abstract` keywords; it uses `module` mixins for shared behavior and duck typing for polymorphism.

```ruby
module Greeter # Mixin / Interface-like contract
  def greet; raise NotImplementedError; end
end

class Person
  attr_reader :name # Encapsulation
  def initialize(name) = @name = name # Constructor
end

class Student < Person # Inheritance
  include Greeter
  def initialize(name, track)
    super(name)
    @track = track
  end
  def greet = "Hi, I'm #{@name} (#{@track})" # Polymorphism
end

class Course # Composition
  def initialize(lead) = @lead = lead
  def intro = @lead.greet
end

puts Course.new(Student.new("Alex", "Ruby")).intro
```

## Exemples commentés exécutables
```ruby
puts "Rails Engine Loaded"
```

## Erreurs courantes et comment les éviter
- **Brûler les étapes :** Copier du code **Ruby on Rails** sans tracer l’état ni les types crée des bugs fragiles.
- **Oublier la gestion d’erreurs :** Ignorer les entrées invalides ou nulles provoque des pannes silencieuses.
- **Sur-concevoir trop tôt :** Ajouter des abstractions inutiles réduit la lisibilité.
- **Négliger la sécurité :** Faire confiance aux entrées brutes ou coder des secrets en dur est risqué.
- **Ne pas tester les cas limites :** Vérifiez toujours les données vides, bornes et grands volumes.

## Exercices avec solutions

### Exercice 1
Écrivez un exemple minimal commenté illustrant le flux principal de **Ruby on Rails**, avec validation des entrées et sortie claire.

<details><summary><strong>Solution 1</strong></summary>

```ruby
puts "Rails Engine Loaded"
```
</details>

### Exercice 2
Refactorisez une solution monolithique en **Ruby on Rails** en deux unités cohérentes (logique et sortie) en gérant un cas d’erreur.

<details><summary><strong>Solution 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Résumé et points clés
Vous disposez désormais d’un guide autonome pour **Ruby on Rails** (Main Back-End Frameworks) : objectifs, concepts du débutant à l’avancé, exemples commentés, erreurs courantes et exercices corrigés. Révisez ces exercices hors ligne pour consolider votre maîtrise.
