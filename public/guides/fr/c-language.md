# C Language — Guide complet autonome

> Référence hors ligne autonome — aucun site externe requis.

## Objectifs pédagogiques
- Comprendre l’architecture, la syntaxe et le modèle mental de **C Language** depuis les bases.
- Progresser du niveau débutant aux modèles intermédiaires et avancés de production.
- Écrire, lire, déboguer et refactoriser du code propre et commenté de manière autonome.
- Identifier les pièges fréquents, cas limites et compromis de performance ou sécurité.
- Mettre en pratique immédiatement grâce aux exercices avec solutions détaillées.

## Concepts : du débutant à l’avancé

### Niveau débutant
- Installation, environnement et vocabulaire essentiel de **C Language**.
- Briques de base : entrées, sorties, état, structures de données et contrôle de flux.
- Lecture attentive des messages d’erreur et vérification pas à pas.

### Niveau intermédiaire
- Conception modulaire : séparation des responsabilités et réutilisation propre.
- Gestion des erreurs, validation, tests et mises à jour d’état prévisibles.
- Travail avec des données réelles, de la configuration et des flux asynchrones.

### Niveau avancé
- Profilage de performance, gestion mémoire/ressources et montée en charge dans **C Language**.
- Durcissement sécurité, observabilité, maintenabilité et mise en production.
- Compromis d’architecture : savoir simplifier, composer, abstraire ou optimiser.

### Modules et plan des leçons
- **Section 1: C Programming Core**
  - Installation & Setup
  - Dynamic Memory: malloc, free, & realloc

## Programmation Orientée Objet (POO) en détail

- **Classes / Objets / Instances / Constructeurs / Encapsulation / Héritage / Polymorphisme / Abstraction / Interfaces / Contrats / Composition**
- **Support:** `simulated (procedural — no native OOP)`
- **Différences natives et limites:** C lacks native classes, constructors, access modifiers, inheritance, polymorphism, and interfaces. You emulate them using `struct` (data), opaque pointers in headers (encapsulation), init/destroy functions (constructors/destructors), function pointer tables / vtables (polymorphism/interfaces), and struct embedding (composition).

```c
#include <stdio.h>

typedef struct Greeter Greeter;
struct Greeter { // Simulated interface (vtable)
    void (*greet)(const Greeter* self);
};

typedef struct { // Simulated class via struct + composition
    Greeter base;
    const char* name;
} Student;

void student_greet(const Greeter* self) {
    const Student* s = (const Student*)self;
    printf("Hi, I'm %s (C OOP pattern)\n", s->name);
}

Student Student_create(const char* name) { // Simulated constructor
    Student s = { { student_greet }, name };
    return s;
}

int main(void) {
    Student s = Student_create("Alex");
    s.base.greet((const Greeter*)&s); // Polymorphic call
    return 0;
}
```

## Exemples commentés exécutables
```c
#include <stdio.h>
int main() {
    printf("Hello C!\n");
    return 0;
}
```

## Erreurs courantes et comment les éviter
- **Brûler les étapes :** Copier du code **C Language** sans tracer l’état ni les types crée des bugs fragiles.
- **Oublier la gestion d’erreurs :** Ignorer les entrées invalides ou nulles provoque des pannes silencieuses.
- **Sur-concevoir trop tôt :** Ajouter des abstractions inutiles réduit la lisibilité.
- **Négliger la sécurité :** Faire confiance aux entrées brutes ou coder des secrets en dur est risqué.
- **Ne pas tester les cas limites :** Vérifiez toujours les données vides, bornes et grands volumes.

## Exercices avec solutions

### Exercice 1
Écrivez un exemple minimal commenté illustrant le flux principal de **C Language**, avec validation des entrées et sortie claire.

<details><summary><strong>Solution 1</strong></summary>

```c
#include <stdio.h>
int main() {
    printf("Hello C!\n");
    return 0;
}
```
</details>

### Exercice 2
Refactorisez une solution monolithique en **C Language** en deux unités cohérentes (logique et sortie) en gérant un cas d’erreur.

<details><summary><strong>Solution 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Résumé et points clés
Vous disposez désormais d’un guide autonome pour **C Language** (Main Programming Languages) : objectifs, concepts du débutant à l’avancé, exemples commentés, erreurs courantes et exercices corrigés. Révisez ces exercices hors ligne pour consolider votre maîtrise.
