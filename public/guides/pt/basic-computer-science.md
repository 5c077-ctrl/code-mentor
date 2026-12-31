# Basic Computer Science — Guia completo independente

> Referência offline autônoma — sem necessidade de site externo.

## Objetivos de aprendizado
- Compreender arquitetura, sintaxe e modelo mental de **Basic Computer Science** desde os fundamentos.
- Avançar do básico até padrões intermediários e técnicas avançadas de produção.
- Escrever, ler, depurar e refatorar código limpo e comentado com autonomia.
- Identificar armadilhas comuns, casos extremos e trade-offs de desempenho e segurança.
- Praticar imediatamente com exercícios acompanhados de soluções.

## Conceitos: do iniciante ao avançado

### Nível iniciante
- Configuração, ambiente e terminologia essencial de **Basic Computer Science**.
- Blocos básicos: entradas, saídas, estado, estruturas de dados e fluxo de controle.
- Leitura cuidadosa de erros e validação passo a passo.

### Nível intermediário
- Design modular: separação de responsabilidades e reutilização limpa.
- Tratamento de erros, validação, testes e atualizações previsíveis.
- Trabalho com dados reais, configuração e fluxos assíncronos.

### Nível avançado
- Otimização de desempenho, eficiência de recursos e escalabilidade em **Basic Computer Science**.
- Segurança, observabilidade, manutenção e prontidão para produção.
- Decisões de arquitetura: quando simplificar, compor ou abstrair.

### Módulos e mapa de lições
- **Section 1: Computer Science Foundations**
  - Installation & Setup
  - Binary & Number Systems
  - Boolean Logic & Truth Tables
  - Logic Gates & Circuit Design
  - Data Representation: ASCII & Unicode
  - Floating Point Arithmetic (IEEE 754)
  - Algorithm Complexity & Big O Notation
  - Arrays & Memory Allocation
  - Linked Lists (Singly & Doubly)
  - Stacks & Queues
  - Hash Tables & Hash Functions
  - Recursion & Call Stack
  - Linear Search vs Binary Search
  - Bubble Sort & Insertion Sort
  - Merge Sort & Quick Sort
  - Trees & Binary Search Trees (BST)
  - Graph Theory Basics
  - Graph Traversals: BFS & DFS
  - Dijkstra's Shortest Path Algorithm
  - Greedy Algorithms
  - Dynamic Programming & Memoization
  - Compiler & Interpreter Pipeline
  - Memory Management: Heap vs Stack
  - Garbage Collection Mechanisms
  - Operating System Concurrency & Threads
  - Mutexes, Semaphores, & Deadlocks
  - Database Normalization & ACID Properties
  - Cryptography & Hashing (RSA, AES, SHA-256)
  - P vs NP Complexity Classes

## Exemplos comentados executáveis
```python
print(bin(42))
```

## Erros comuns e como evitá-los
- **Pular fundamentos:** Copiar trechos em **Basic Computer Science** sem entender tipos e fluxo gera código frágil.
- **Ignorar erros:** Não tratar entradas inválidas ou nulas causa falhas silenciosas.
- **Abstração prematura:** Complexidade desnecessária prejudica a leitura.
- **Descuidar da segurança:** Confiar em entradas sem validação ou expor chaves é arriscado.
- **Esquecer casos extremos:** Teste sempre dados vazios, limites e volumes grandes.

## Exercícios com soluções

### Exercício 1
Escreva um exemplo mínimo comentado demonstrando o fluxo principal de **Basic Computer Science**, com validação e saída clara.

<details><summary><strong>Solução 1</strong></summary>

```python
print(bin(42))
```
</details>

### Exercício 2
Refatore uma solução única em **Basic Computer Science** em duas unidades coesas (lógica e saída) tratando um caso de erro.

<details><summary><strong>Solução 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumo e pontos principais
Você agora possui um guia offline completo para **Basic Computer Science** (Basics): objetivos, conceitos progressivos, exemplos comentados, erros comuns e exercícios resolvidos.
