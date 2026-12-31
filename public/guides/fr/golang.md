# Go (Golang) — Guide complet autonome

> Référence hors ligne autonome — aucun site externe requis.

## Objectifs pédagogiques
- Comprendre l’architecture, la syntaxe et le modèle mental de **Go (Golang)** depuis les bases.
- Progresser du niveau débutant aux modèles intermédiaires et avancés de production.
- Écrire, lire, déboguer et refactoriser du code propre et commenté de manière autonome.
- Identifier les pièges fréquents, cas limites et compromis de performance ou sécurité.
- Mettre en pratique immédiatement grâce aux exercices avec solutions détaillées.

## Concepts : du débutant à l’avancé

### Niveau débutant
- Installation, environnement et vocabulaire essentiel de **Go (Golang)**.
- Briques de base : entrées, sorties, état, structures de données et contrôle de flux.
- Lecture attentive des messages d’erreur et vérification pas à pas.

### Niveau intermédiaire
- Conception modulaire : séparation des responsabilités et réutilisation propre.
- Gestion des erreurs, validation, tests et mises à jour d’état prévisibles.
- Travail avec des données réelles, de la configuration et des flux asynchrones.

### Niveau avancé
- Profilage de performance, gestion mémoire/ressources et montée en charge dans **Go (Golang)**.
- Durcissement sécurité, observabilité, maintenabilité et mise en production.
- Compromis d’architecture : savoir simplifier, composer, abstraire ou optimiser.

### Modules et plan des leçons
- **Section 1: Go Fundamentals**
  - Installation & Setup
  - Goroutines & Channels

## Programmation Orientée Objet (POO) en détail

- **Classes / Objets / Instances / Constructeurs / Encapsulation / Héritage / Polymorphisme / Abstraction / Interfaces / Contrats / Composition**
- **Support:** `struct + interface (no classes/inheritance)`
- **Différences natives et limites:** Go intentionally omits classes, constructors, and classical inheritance. Instead it uses `struct` types, `NewX(...)` factory functions, exported/unexported identifiers (capitalization for encapsulation), implicit `interface` satisfaction (duck typing), and struct embedding (composition over inheritance).

```go
package main
import "fmt"

type Greeter interface { // Implicit interface
    Greet() string
}

type Person struct {
    name string // unexported field (encapsulation)
}

func NewPerson(name string) Person { return Person{name: name} } // Constructor pattern
func (p Person) Name() string { return p.name }

type Student struct {
    Person // Composition via embedding (not inheritance)
    Track  string
}

func (s Student) Greet() string { return fmt.Sprintf("Hi, I'm %s (%s)", s.Name(), s.Track) }

func main() {
    var g Greeter = Student{Person: NewPerson("Alex"), Track: "Go"}
    fmt.Println(g.Greet())
}
```

## Exemples commentés exécutables
```go
package main
import "fmt"
func main() {
    fmt.Println("Hello Go!")
}
```

## Erreurs courantes et comment les éviter
- **Brûler les étapes :** Copier du code **Go (Golang)** sans tracer l’état ni les types crée des bugs fragiles.
- **Oublier la gestion d’erreurs :** Ignorer les entrées invalides ou nulles provoque des pannes silencieuses.
- **Sur-concevoir trop tôt :** Ajouter des abstractions inutiles réduit la lisibilité.
- **Négliger la sécurité :** Faire confiance aux entrées brutes ou coder des secrets en dur est risqué.
- **Ne pas tester les cas limites :** Vérifiez toujours les données vides, bornes et grands volumes.

## Exercices avec solutions

### Exercice 1
Écrivez un exemple minimal commenté illustrant le flux principal de **Go (Golang)**, avec validation des entrées et sortie claire.

<details><summary><strong>Solution 1</strong></summary>

```go
package main
import "fmt"
func main() {
    fmt.Println("Hello Go!")
}
```
</details>

### Exercice 2
Refactorisez une solution monolithique en **Go (Golang)** en deux unités cohérentes (logique et sortie) en gérant un cas d’erreur.

<details><summary><strong>Solution 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Résumé et points clés
Vous disposez désormais d’un guide autonome pour **Go (Golang)** (Main Programming Languages) : objectifs, concepts du débutant à l’avancé, exemples commentés, erreurs courantes et exercices corrigés. Révisez ces exercices hors ligne pour consolider votre maîtrise.
