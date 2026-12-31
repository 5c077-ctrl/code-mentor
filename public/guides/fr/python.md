# Python — Guide complet autonome

> Référence hors ligne autonome — aucun site externe requis.

## Objectifs pédagogiques
- Comprendre l’architecture, la syntaxe et le modèle mental de **Python** depuis les bases.
- Progresser du niveau débutant aux modèles intermédiaires et avancés de production.
- Écrire, lire, déboguer et refactoriser du code propre et commenté de manière autonome.
- Identifier les pièges fréquents, cas limites et compromis de performance ou sécurité.
- Mettre en pratique immédiatement grâce aux exercices avec solutions détaillées.

## Concepts : du débutant à l’avancé

### Niveau débutant
- Installation, environnement et vocabulaire essentiel de **Python**.
- Briques de base : entrées, sorties, état, structures de données et contrôle de flux.
- Lecture attentive des messages d’erreur et vérification pas à pas.

### Niveau intermédiaire
- Conception modulaire : séparation des responsabilités et réutilisation propre.
- Gestion des erreurs, validation, tests et mises à jour d’état prévisibles.
- Travail avec des données réelles, de la configuration et des flux asynchrones.

### Niveau avancé
- Profilage de performance, gestion mémoire/ressources et montée en charge dans **Python**.
- Durcissement sécurité, observabilité, maintenabilité et mise en production.
- Compromis d’architecture : savoir simplifier, composer, abstraire ou optimiser.

### Modules et plan des leçons
- **Section 1: Basics**
  - Installation & Setup
  - Getting started
  - Execute Python scripts
  - Variables and Types
  - Python Strings (With Examples)
  - Python String replace() Method
  - join() function in Python
  - String find() in Python
  - Python String split() Method
  - Generate Random Numbers in Python
  - How to read keyboard-input?
- **Section 2: Control Structure**
  - Conditional Branching (if, elif, else)
  - For Loops & Iteration
  - While Loops & Condition Checks
  - Loop Control: break & continue
  - Match Case Statements (Python 3.10+)
- **Section 3: Data and operations**
  - Numbers & Arithmetic Operators
  - Booleans & Logical Operators
  - Dictionaries & Key-Value Pairs
  - Tuples & Sets
  - Bitwise Operations in Python
- **Section 4: Functions**
  - Defining Functions & Return Values
  - Default & Keyword Arguments
  - Arbitrary Arguments (*args, **kwargs)
  - Lambda Functions & Higher-Order Functions
  - Decorators & Generators
- **Section 5: Lists**
  - List Creation & Indexing
  - List Slicing & Operations
  - List Methods (append, extend, pop, remove)
  - List Comprehensions
  - Sorting Lists & Custom Keys
- **Section 6: File Handling**
  - Opening & Reading Text Files
  - Writing & Appending to Files
  - Working with JSON Data
  - CSV File Operations
  - File Paths & OS File System (`os` & `pathlib`)
- **Section 7: Audio**
  - Audio Data Structures & Waveform Basics
  - Reading & Writing WAV Files (`wave` module)
  - Synthesizing Sine Wave Audio Tones
  - Audio Processing with Librosa & Pygame
  - Building a Python MP3 / WAV Audio Player
- **Section 8: OOP**
  - Classes, Objects, & `__init__` Constructor
  - Instance vs Class Attributes & Methods
  - Inheritance & `super()` Function
  - Encapsulation & Private Members
  - Polymorphism, Dunder Methods, & Abstract Classes

## Programmation Orientée Objet (POO) en détail

- **Classes / Objets / Instances / Constructeurs / Encapsulation / Héritage / Polymorphisme / Abstraction / Interfaces / Contrats / Composition**
- **Support:** `full (multi-paradigm)`
- **Différences natives et limites:** Python has no enforced compile-time `private` access (uses `_protected` / `__name_mangling` conventions) and no native `interface` keyword (uses `abc.ABC` or `typing.Protocol`). Supports multiple inheritance (resolved via C3 MRO).

```python
from abc import ABC, abstractmethod

# Interface / Abstraction via ABC
class Greeter(ABC):
    @abstractmethod
    def greet(self) -> str:
        pass

# Encapsulation via private attribute convention + property
class Person:
    def __init__(self, name: str):  # Constructor
        self._name = name

    @property
    def name(self) -> str:
        return self._name

# Inheritance + Polymorphism
class Student(Person, Greeter):
    def __init__(self, name: str, track: str):
        super().__init__(name)
        self.track = track

    def greet(self) -> str:
        return f"Hi, I'm {self.name} studying {self.track}!"

# Composition: Course has-a Instructor/Student
class Course:
    def __init__(self, title: str, greeter: Greeter):
        self.title = title
        self.greeter = greeter

    def intro(self) -> str:
        return f"[{self.title}] {self.greeter.greet()}"

student = Student("Alex", "Python")  # Object / Instance
print(Course("Python 101", student).intro())
```

## Exemples commentés exécutables
```python
print("Hello, Python!")
```

## Erreurs courantes et comment les éviter
- **Brûler les étapes :** Copier du code **Python** sans tracer l’état ni les types crée des bugs fragiles.
- **Oublier la gestion d’erreurs :** Ignorer les entrées invalides ou nulles provoque des pannes silencieuses.
- **Sur-concevoir trop tôt :** Ajouter des abstractions inutiles réduit la lisibilité.
- **Négliger la sécurité :** Faire confiance aux entrées brutes ou coder des secrets en dur est risqué.
- **Ne pas tester les cas limites :** Vérifiez toujours les données vides, bornes et grands volumes.

## Exercices avec solutions

### Exercice 1
Écrivez un exemple minimal commenté illustrant le flux principal de **Python**, avec validation des entrées et sortie claire.

<details><summary><strong>Solution 1</strong></summary>

```python
print("Hello, Python!")
```
</details>

### Exercice 2
Refactorisez une solution monolithique en **Python** en deux unités cohérentes (logique et sortie) en gérant un cas d’erreur.

<details><summary><strong>Solution 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Résumé et points clés
Vous disposez désormais d’un guide autonome pour **Python** (Main Programming Languages) : objectifs, concepts du débutant à l’avancé, exemples commentés, erreurs courantes et exercices corrigés. Révisez ces exercices hors ligne pour consolider votre maîtrise.
