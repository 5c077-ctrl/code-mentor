# Python for Data Science — Guide complet autonome

> Référence hors ligne autonome — aucun site externe requis.

## Objectifs pédagogiques
- Comprendre l’architecture, la syntaxe et le modèle mental de **Python for Data Science** depuis les bases.
- Progresser du niveau débutant aux modèles intermédiaires et avancés de production.
- Écrire, lire, déboguer et refactoriser du code propre et commenté de manière autonome.
- Identifier les pièges fréquents, cas limites et compromis de performance ou sécurité.
- Mettre en pratique immédiatement grâce aux exercices avec solutions détaillées.

## Concepts : du débutant à l’avancé

### Niveau débutant
- Installation, environnement et vocabulaire essentiel de **Python for Data Science**.
- Briques de base : entrées, sorties, état, structures de données et contrôle de flux.
- Lecture attentive des messages d’erreur et vérification pas à pas.

### Niveau intermédiaire
- Conception modulaire : séparation des responsabilités et réutilisation propre.
- Gestion des erreurs, validation, tests et mises à jour d’état prévisibles.
- Travail avec des données réelles, de la configuration et des flux asynchrones.

### Niveau avancé
- Profilage de performance, gestion mémoire/ressources et montée en charge dans **Python for Data Science**.
- Durcissement sécurité, observabilité, maintenabilité et mise en production.
- Compromis d’architecture : savoir simplifier, composer, abstraire ou optimiser.

### Modules et plan des leçons
- **Module 1: Scientific Computing with NumPy**
  - Installation & Setup
  - NumPy N-Dimensional Arrays (`np.array`)
  - Vectorized Operations & Broadcasting
  - Array Slicing, Reshaping & Indexing
  - Linear Algebra & Statistics in NumPy
- **Module 2: Data Manipulation with Pandas**
  - Pandas Series & DataFrames
  - Data Ingestion & Selection (`read_csv`, `.loc`, `.iloc`)
  - Data Cleaning & Missing Value Handling (`dropna`, `fillna`)
  - Grouping & Aggregations (`groupby`, `pivot_table`)
  - Merging & Joining DataFrames (`merge`, `concat`)
- **Module 3: Visualization & Exploratory Analysis**
  - Data Visualization with Matplotlib
  - Statistical Plots with Seaborn (`sns.heatmap`, `sns.boxplot`)
  - Feature Engineering & One-Hot Encoding
  - Exploratory Data Analysis (EDA) Workflow
  - Data Science Capstone: End-to-End Housing Market Analysis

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

## Notes complètes IA & Machine Learning

### 1. Bases du Machine Learning
- **Paradigmes :** Apprentissage supervisé (classification, régression), non supervisé (clustering, réduction de dimension) et par renforcement (agent, état, action, récompense).
- **Pipeline :** Collecte → nettoyage & features → séparation train/validation/test → entraînement → évaluation (précision, rappel, F1, RMSE) → déploiement et suivi.
- **Généralisation :** Éviter le **surapprentissage** (régularisation L1/L2, dropout, validation croisée) et le **sous-apprentissage** (modèle plus expressif, meilleures features).

### 2. Réseaux de neurones & Deep Learning
- **Bases :** Neurones (somme pondérée + biais + activation `ReLU`, `GELU`, `Sigmoid`, `Softmax`).
- **Entraînement :** Propagation avant → fonction de perte → **rétropropagation** des gradients → optimiseurs (`SGD`, `AdamW`).
- **Architectures :** MLP, CNN (vision), RNN/LSTM (séquences), **Transformers** (auto-attention).

### 3. Grands modèles de langage (LLM)
- **Principe :** Tokenisation → **embeddings** vectoriels → couches Transformer entraînées à prédire le token suivant.
- **Cycle de vie :** Pré-entraînement → fine-tuning supervisé → alignement (RLHF / DPO).
- **Contrôles :** `temperature`, `top_p`, prompt système et **fenêtre de contexte**. Attention aux **hallucinations**.

### 4. Ingénierie de prompts
- **Techniques :** Prompt système clair, **zero-shot**, **few-shot**, **chaîne de pensée (CoT)** et **sorties structurées** (JSON).
- **Fiabilité :** Décomposer les tâches complexes, préciser les contraintes et tester sur des jeux d’évaluation.

### 5. Génération augmentée par récupération (RAG)
- **Architecture :** Découpage (**chunking**) → **embeddings** → base vectorielle (+ recherche hybride BM25) → injection du contexte top-k dans le prompt → réponse ancrée avec **citations**.
- **Risques :** Mauvais découpage, contexte manquant, injection de prompt dans les documents récupérés.

### 6. Éthique de l’IA, sécurité et usage responsable
- **Biais et équité**, **confidentialité / PII**, **sécurité**, **transparence**, **propriété intellectuelle**, **impact environnemental** et **supervision humaine** pour les décisions critiques.

## Exemples commentés exécutables
```python
import numpy as np
print("NumPy Version:", np.__version__)
```

## Erreurs courantes et comment les éviter
- **Brûler les étapes :** Copier du code **Python for Data Science** sans tracer l’état ni les types crée des bugs fragiles.
- **Oublier la gestion d’erreurs :** Ignorer les entrées invalides ou nulles provoque des pannes silencieuses.
- **Sur-concevoir trop tôt :** Ajouter des abstractions inutiles réduit la lisibilité.
- **Négliger la sécurité :** Faire confiance aux entrées brutes ou coder des secrets en dur est risqué.
- **Ne pas tester les cas limites :** Vérifiez toujours les données vides, bornes et grands volumes.

## Exercices avec solutions

### Exercice 1
Écrivez un exemple minimal commenté illustrant le flux principal de **Python for Data Science**, avec validation des entrées et sortie claire.

<details><summary><strong>Solution 1</strong></summary>

```python
import numpy as np
print("NumPy Version:", np.__version__)
```
</details>

### Exercice 2
Refactorisez une solution monolithique en **Python for Data Science** en deux unités cohérentes (logique et sortie) en gérant un cas d’erreur.

<details><summary><strong>Solution 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Résumé et points clés
Vous disposez désormais d’un guide autonome pour **Python for Data Science** (AI & Machine Learning) : objectifs, concepts du débutant à l’avancé, exemples commentés, erreurs courantes et exercices corrigés. Révisez ces exercices hors ligne pour consolider votre maîtrise.
