# C++ — Guide complet autonome

> Référence hors ligne autonome — aucun site externe requis.

## Objectifs pédagogiques
- Comprendre l’architecture, la syntaxe et le modèle mental de **C++** depuis les bases.
- Progresser du niveau débutant aux modèles intermédiaires et avancés de production.
- Écrire, lire, déboguer et refactoriser du code propre et commenté de manière autonome.
- Identifier les pièges fréquents, cas limites et compromis de performance ou sécurité.
- Mettre en pratique immédiatement grâce aux exercices avec solutions détaillées.

## Concepts : du débutant à l’avancé

### Niveau débutant
- Installation, environnement et vocabulaire essentiel de **C++**.
- Briques de base : entrées, sorties, état, structures de données et contrôle de flux.
- Lecture attentive des messages d’erreur et vérification pas à pas.

### Niveau intermédiaire
- Conception modulaire : séparation des responsabilités et réutilisation propre.
- Gestion des erreurs, validation, tests et mises à jour d’état prévisibles.
- Travail avec des données réelles, de la configuration et des flux asynchrones.

### Niveau avancé
- Profilage de performance, gestion mémoire/ressources et montée en charge dans **C++**.
- Durcissement sécurité, observabilité, maintenabilité et mise en production.
- Compromis d’architecture : savoir simplifier, composer, abstraire ou optimiser.

### Modules et plan des leçons
- **Section 1: C++ Essentials**
  - Installation & Setup
  - Pointers, References, & Memory
  - C++ Classes, Constructors, & RAII
  - C++ Standard Template Library (STL)

## Programmation Orientée Objet (POO) en détail

- **Classes / Objets / Instances / Constructeurs / Encapsulation / Héritage / Polymorphisme / Abstraction / Interfaces / Contrats / Composition**
- **Support:** `full (multi-paradigm)`
- **Différences natives et limites:** C++ has no native `interface` keyword; interfaces are modeled as pure abstract classes (all pure virtual methods `= 0` and virtual destructor). Supports multiple inheritance (requires `virtual` inheritance to avoid diamond duplicates) and deterministic destructors (RAII).

```cpp
#include <iostream>
#include <memory>
#include <string>

// Interface via pure abstract class
class Greeter {
public:
    virtual std::string greet() const = 0;
    virtual ~Greeter() = default;
};

class Person { // Encapsulation + Constructor
    std::string name;
public:
    explicit Person(std::string n) : name(std::move(n)) {}
    const std::string& getName() const { return name; }
};

class Student : public Person, public Greeter { // Inheritance + Polymorphism
    std::string track;
public:
    Student(std::string n, std::string t) : Person(std::move(n)), track(std::move(t)) {}
    std::string greet() const override { return "Hi, I'm " + getName() + " (" + track + ")"; }
};

class Course { // Composition via smart pointer
    std::shared_ptr<Greeter> greeter;
public:
    explicit Course(std::shared_ptr<Greeter> g) : greeter(std::move(g)) {}
    void start() const { std::cout << greeter->greet() << std::endl; }
};

int main() {
    Course(std::make_shared<Student>("Alex", "C++")).start();
    return 0;
}
```

## Exemples commentés exécutables
```cpp
#include <iostream>
int main() {
    std::cout << "Hello C++!" << std::endl;
    return 0;
}
```

## Erreurs courantes et comment les éviter
- **Brûler les étapes :** Copier du code **C++** sans tracer l’état ni les types crée des bugs fragiles.
- **Oublier la gestion d’erreurs :** Ignorer les entrées invalides ou nulles provoque des pannes silencieuses.
- **Sur-concevoir trop tôt :** Ajouter des abstractions inutiles réduit la lisibilité.
- **Négliger la sécurité :** Faire confiance aux entrées brutes ou coder des secrets en dur est risqué.
- **Ne pas tester les cas limites :** Vérifiez toujours les données vides, bornes et grands volumes.

## Exercices avec solutions

### Exercice 1
Écrivez un exemple minimal commenté illustrant le flux principal de **C++**, avec validation des entrées et sortie claire.

<details><summary><strong>Solution 1</strong></summary>

```cpp
#include <iostream>
int main() {
    std::cout << "Hello C++!" << std::endl;
    return 0;
}
```
</details>

### Exercice 2
Refactorisez une solution monolithique en **C++** en deux unités cohérentes (logique et sortie) en gérant un cas d’erreur.

<details><summary><strong>Solution 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Résumé et points clés
Vous disposez désormais d’un guide autonome pour **C++** (Main Programming Languages) : objectifs, concepts du débutant à l’avancé, exemples commentés, erreurs courantes et exercices corrigés. Révisez ces exercices hors ligne pour consolider votre maîtrise.
