# Python — Guia completo independente

> Referência offline autônoma — sem necessidade de site externo.

## Objetivos de aprendizado
- Compreender arquitetura, sintaxe e modelo mental de **Python** desde os fundamentos.
- Avançar do básico até padrões intermediários e técnicas avançadas de produção.
- Escrever, ler, depurar e refatorar código limpo e comentado com autonomia.
- Identificar armadilhas comuns, casos extremos e trade-offs de desempenho e segurança.
- Praticar imediatamente com exercícios acompanhados de soluções.

## Conceitos: do iniciante ao avançado

### Nível iniciante
- Configuração, ambiente e terminologia essencial de **Python**.
- Blocos básicos: entradas, saídas, estado, estruturas de dados e fluxo de controle.
- Leitura cuidadosa de erros e validação passo a passo.

### Nível intermediário
- Design modular: separação de responsabilidades e reutilização limpa.
- Tratamento de erros, validação, testes e atualizações previsíveis.
- Trabalho com dados reais, configuração e fluxos assíncronos.

### Nível avançado
- Otimização de desempenho, eficiência de recursos e escalabilidade em **Python**.
- Segurança, observabilidade, manutenção e prontidão para produção.
- Decisões de arquitetura: quando simplificar, compor ou abstrair.

### Módulos e mapa de lições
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

## Programação Orientada a Objetos (POO) em detalhe

- **Classes / Objetos / Instâncias / Construtores / Encapsulamento / Herança / Polimorfismo / Abstração / Interfaces / Contratos / Composição**
- **Support:** `full (multi-paradigm)`
- **Diferenças nativas e limitações:** Python has no enforced compile-time `private` access (uses `_protected` / `__name_mangling` conventions) and no native `interface` keyword (uses `abc.ABC` or `typing.Protocol`). Supports multiple inheritance (resolved via C3 MRO).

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

## Exemplos comentados executáveis
```python
print("Hello, Python!")
```

## Erros comuns e como evitá-los
- **Pular fundamentos:** Copiar trechos em **Python** sem entender tipos e fluxo gera código frágil.
- **Ignorar erros:** Não tratar entradas inválidas ou nulas causa falhas silenciosas.
- **Abstração prematura:** Complexidade desnecessária prejudica a leitura.
- **Descuidar da segurança:** Confiar em entradas sem validação ou expor chaves é arriscado.
- **Esquecer casos extremos:** Teste sempre dados vazios, limites e volumes grandes.

## Exercícios com soluções

### Exercício 1
Escreva um exemplo mínimo comentado demonstrando o fluxo principal de **Python**, com validação e saída clara.

<details><summary><strong>Solução 1</strong></summary>

```python
print("Hello, Python!")
```
</details>

### Exercício 2
Refatore uma solução única em **Python** em duas unidades coesas (lógica e saída) tratando um caso de erro.

<details><summary><strong>Solução 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumo e pontos principais
Você agora possui um guia offline completo para **Python** (Main Programming Languages): objetivos, conceitos progressivos, exemplos comentados, erros comuns e exercícios resolvidos.
