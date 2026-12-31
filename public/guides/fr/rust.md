# Rust — Guide complet autonome

> Référence hors ligne autonome — aucun site externe requis.

## Objectifs pédagogiques
- Comprendre l’architecture, la syntaxe et le modèle mental de **Rust** depuis les bases.
- Progresser du niveau débutant aux modèles intermédiaires et avancés de production.
- Écrire, lire, déboguer et refactoriser du code propre et commenté de manière autonome.
- Identifier les pièges fréquents, cas limites et compromis de performance ou sécurité.
- Mettre en pratique immédiatement grâce aux exercices avec solutions détaillées.

## Concepts : du débutant à l’avancé

### Niveau débutant
- Installation, environnement et vocabulaire essentiel de **Rust**.
- Briques de base : entrées, sorties, état, structures de données et contrôle de flux.
- Lecture attentive des messages d’erreur et vérification pas à pas.

### Niveau intermédiaire
- Conception modulaire : séparation des responsabilités et réutilisation propre.
- Gestion des erreurs, validation, tests et mises à jour d’état prévisibles.
- Travail avec des données réelles, de la configuration et des flux asynchrones.

### Niveau avancé
- Profilage de performance, gestion mémoire/ressources et montée en charge dans **Rust**.
- Durcissement sécurité, observabilité, maintenabilité et mise en production.
- Compromis d’architecture : savoir simplifier, composer, abstraire ou optimiser.

### Modules et plan des leçons
- **Section 1: Rust Core**
  - Installation & Setup
  - Rust Ownership & Borrowing

## Programmation Orientée Objet (POO) en détail

- **Classes / Objets / Instances / Constructeurs / Encapsulation / Héritage / Polymorphisme / Abstraction / Interfaces / Contrats / Composition**
- **Support:** `struct + trait (no classes/inheritance)`
- **Différences natives et limites:** Rust has no classes or classical inheritance. It uses `struct`/`enum` for data, `impl` blocks with `new()` associated functions, module visibility (`pub`) for encapsulation, `trait` definitions for interfaces/abstraction, and generics or trait objects (`dyn Trait`) for polymorphism. Composition is the default.

```rust
trait Greeter { // Interface / Abstraction
    fn greet(&self) -> String;
}

struct Person { name: String } // Encapsulation (private by default)
impl Person {
    fn new(name: &str) -> Self { Self { name: name.to_string() } }
    fn name(&self) -> &str { &self.name }
}

struct Student { person: Person, track: String } // Composition
impl Greeter for Student { // Polymorphism via trait impl
    fn greet(&self) -> String {
        format!("Hi, I'm {} ({})", self.person.name(), self.track)
    }
}

fn introduce(g: &dyn Greeter) { println!("{}", g.greet()); }

fn main() {
    let s = Student { person: Person::new("Alex"), track: "Rust".into() };
    introduce(&s);
}
```

## Exemples commentés exécutables
```rust
fn main() {
    println!("Hello Rust!");
}
```

## Erreurs courantes et comment les éviter
- **Brûler les étapes :** Copier du code **Rust** sans tracer l’état ni les types crée des bugs fragiles.
- **Oublier la gestion d’erreurs :** Ignorer les entrées invalides ou nulles provoque des pannes silencieuses.
- **Sur-concevoir trop tôt :** Ajouter des abstractions inutiles réduit la lisibilité.
- **Négliger la sécurité :** Faire confiance aux entrées brutes ou coder des secrets en dur est risqué.
- **Ne pas tester les cas limites :** Vérifiez toujours les données vides, bornes et grands volumes.

## Exercices avec solutions

### Exercice 1
Écrivez un exemple minimal commenté illustrant le flux principal de **Rust**, avec validation des entrées et sortie claire.

<details><summary><strong>Solution 1</strong></summary>

```rust
fn main() {
    println!("Hello Rust!");
}
```
</details>

### Exercice 2
Refactorisez une solution monolithique en **Rust** en deux unités cohérentes (logique et sortie) en gérant un cas d’erreur.

<details><summary><strong>Solution 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Résumé et points clés
Vous disposez désormais d’un guide autonome pour **Rust** (Main Programming Languages) : objectifs, concepts du débutant à l’avancé, exemples commentés, erreurs courantes et exercices corrigés. Révisez ces exercices hors ligne pour consolider votre maîtrise.
