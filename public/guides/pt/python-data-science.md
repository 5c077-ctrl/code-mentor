# Python for Data Science — Guia completo independente

> Referência offline autônoma — sem necessidade de site externo.

## Objetivos de aprendizado
- Compreender arquitetura, sintaxe e modelo mental de **Python for Data Science** desde os fundamentos.
- Avançar do básico até padrões intermediários e técnicas avançadas de produção.
- Escrever, ler, depurar e refatorar código limpo e comentado com autonomia.
- Identificar armadilhas comuns, casos extremos e trade-offs de desempenho e segurança.
- Praticar imediatamente com exercícios acompanhados de soluções.

## Conceitos: do iniciante ao avançado

### Nível iniciante
- Configuração, ambiente e terminologia essencial de **Python for Data Science**.
- Blocos básicos: entradas, saídas, estado, estruturas de dados e fluxo de controle.
- Leitura cuidadosa de erros e validação passo a passo.

### Nível intermediário
- Design modular: separação de responsabilidades e reutilização limpa.
- Tratamento de erros, validação, testes e atualizações previsíveis.
- Trabalho com dados reais, configuração e fluxos assíncronos.

### Nível avançado
- Otimização de desempenho, eficiência de recursos e escalabilidade em **Python for Data Science**.
- Segurança, observabilidade, manutenção e prontidão para produção.
- Decisões de arquitetura: quando simplificar, compor ou abstrair.

### Módulos e mapa de lições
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

## Notas completas de IA & Machine Learning

### 1. Fundamentos de Machine Learning
- **Paradigmas:** Aprendizado supervisionado (classificação, regressão), não supervisionado (clustering) e por reforço.
- **Fluxo:** Dados → limpeza e features → treino/validação/teste → treinamento → métricas (precisão, recall, F1, RMSE) → monitoramento.
- **Generalização:** Evitar **overfitting** (regularização, dropout, validação cruzada) e **underfitting**.

### 2. Redes neurais e Deep Learning
- **Bases:** Neurônios com ativações (`ReLU`, `GELU`, `Sigmoid`, `Softmax`).
- **Treino:** Forward pass → função de perda → **backpropagation** → otimizadores (`SGD`, `AdamW`).
- **Arquiteturas:** MLP, CNN, RNN/LSTM e **Transformers** (autoatenção).

### 3. Grandes modelos de linguagem (LLMs)
- **Funcionamento:** Tokenização → **embeddings** → Transformers prevendo o próximo token.
- **Ciclo:** Pré-treinamento → fine-tuning supervisionado → alinhamento (RLHF / DPO).
- **Controles:** `temperature`, `top_p`, prompt de sistema e **janela de contexto**; atenção a **alucinações**.

### 4. Engenharia de prompts
- **Técnicas:** **Zero-shot**, **few-shot**, **Chain-of-Thought** e **saídas estruturadas** (JSON).
- **Confiabilidade:** Dividir tarefas complexas, definir formato e avaliar com casos de teste.

### 5. Geração aumentada por recuperação (RAG)
- **Arquitetura:** **Chunking** → **embeddings** → banco vetorial (+ busca híbrida BM25) → contexto top-k → resposta com **citações**.
- **Riscos:** Chunking ruim, contexto ausente e prompt injection em documentos recuperados.

### 6. Ética em IA, segurança e uso responsável
- **Viés e equidade**, **privacidade (PII)**, **transparência**, **direitos autorais**, **impacto ambiental** e **supervisão humana**.

## Exemplos comentados executáveis
```python
import numpy as np
print("NumPy Version:", np.__version__)
```

## Erros comuns e como evitá-los
- **Pular fundamentos:** Copiar trechos em **Python for Data Science** sem entender tipos e fluxo gera código frágil.
- **Ignorar erros:** Não tratar entradas inválidas ou nulas causa falhas silenciosas.
- **Abstração prematura:** Complexidade desnecessária prejudica a leitura.
- **Descuidar da segurança:** Confiar em entradas sem validação ou expor chaves é arriscado.
- **Esquecer casos extremos:** Teste sempre dados vazios, limites e volumes grandes.

## Exercícios com soluções

### Exercício 1
Escreva um exemplo mínimo comentado demonstrando o fluxo principal de **Python for Data Science**, com validação e saída clara.

<details><summary><strong>Solução 1</strong></summary>

```python
import numpy as np
print("NumPy Version:", np.__version__)
```
</details>

### Exercício 2
Refatore uma solução única em **Python for Data Science** em duas unidades coesas (lógica e saída) tratando um caso de erro.

<details><summary><strong>Solução 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumo e pontos principais
Você agora possui um guia offline completo para **Python for Data Science** (AI & Machine Learning): objetivos, conceitos progressivos, exemplos comentados, erros comuns e exercícios resolvidos.
