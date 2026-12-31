# MongoDB — Guia completo independente

> Referência offline autônoma — sem necessidade de site externo.

## Objetivos de aprendizado
- Compreender arquitetura, sintaxe e modelo mental de **MongoDB** desde os fundamentos.
- Avançar do básico até padrões intermediários e técnicas avançadas de produção.
- Escrever, ler, depurar e refatorar código limpo e comentado com autonomia.
- Identificar armadilhas comuns, casos extremos e trade-offs de desempenho e segurança.
- Praticar imediatamente com exercícios acompanhados de soluções.

## Conceitos: do iniciante ao avançado

### Nível iniciante
- Configuração, ambiente e terminologia essencial de **MongoDB**.
- Blocos básicos: entradas, saídas, estado, estruturas de dados e fluxo de controle.
- Leitura cuidadosa de erros e validação passo a passo.

### Nível intermediário
- Design modular: separação de responsabilidades e reutilização limpa.
- Tratamento de erros, validação, testes e atualizações previsíveis.
- Trabalho com dados reais, configuração e fluxos assíncronos.

### Nível avançado
- Otimização de desempenho, eficiência de recursos e escalabilidade em **MongoDB**.
- Segurança, observabilidade, manutenção e prontidão para produção.
- Decisões de arquitetura: quando simplificar, compor ou abstrair.

### Módulos e mapa de lições
- **Section 1: Fundamentals & CRUD Operations**
  - Installation & Setup
  - 01 Introduction to NoSQL & BSON Documents
  - 02 Installing MongoDB & mongosh CLI
  - 03 Databases, Collections, & Documents
  - 04 Inserting Documents (`insertOne`, `insertMany`)
  - 05 Querying Documents (`find`, `findOne`)
  - 06 Query Operators (`$eq`, `$gt`, `$lt`, `$in`)
  - 07 Logical Operators (`$and`, `$or`, `$not`, `$nor`)
  - 08 Element Operators (`$exists`, `$type`)
  - 09 Updating Documents (`updateOne`, `updateMany`)
  - 10 Array Update Operators (`$push`, `$pull`, `$addToSet`)
  - 11 Deleting Documents (`deleteOne`, `deleteMany`)
  - 12 Cursor Methods (`limit`, `skip`, `sort`)
- **Section 2: Aggregation Pipeline & Data Modeling**
  - 13 Intro to Aggregation Pipeline
  - 14 `$match` & `$project` Stages
  - 15 `$group` Stage & Accumulators
  - 16 `$sort`, `$limit`, & `$skip` Stages
  - 17 `$unwind` Array Stage
  - 18 `$lookup` Relational Joins
  - 19 `$facet` Multi-Pipeline Aggregations
  - 20 Data Modeling: Embedding vs Referencing
  - 21 One-to-Many & Many-to-Many Relationships
  - 22 Schema Validation & JSON Schema Rules
  - 23 MongoDB Transactions & ACID Multi-Document Sessions
  - 24 Time Series Collections
  - 25 Geospatial Queries (`2dsphere` & `$near`)
- **Section 3: Indexes, Performance, & Administration**
  - 26 Index Types: Single Field, Compound, & Multikey
  - 27 Index Properties: Unique, Partial, & TTL
  - 28 Query Optimization & `explain()` Execution Plans
  - 29 Atlas Search & Full-Text Search
  - 30 Replication & Replica Sets Architecture
  - 31 Sharding Architecture & Cluster Scaling
  - 32 MongoDB Security: Auth, RBAC, & Encryption
  - 33 Backup, Restore, & Disaster Recovery (`mongodump` / `mongorestore`)
  - 34 Mongoose ODM for Node.js
  - 35 PyMongo & Motor for Async Python
  - 36 Change Streams & Real-Time Event Listening
  - 37 In-Memory Caching & Performance Tuning
  - 38 Building a Production REST API with MongoDB
  - 39 Capstone: Full-Stack App & MongoDB Master Certificate

## Exemplos comentados executáveis
```javascript
console.log("MongoDB Connection Initialized");
```

## Erros comuns e como evitá-los
- **Pular fundamentos:** Copiar trechos em **MongoDB** sem entender tipos e fluxo gera código frágil.
- **Ignorar erros:** Não tratar entradas inválidas ou nulas causa falhas silenciosas.
- **Abstração prematura:** Complexidade desnecessária prejudica a leitura.
- **Descuidar da segurança:** Confiar em entradas sem validação ou expor chaves é arriscado.
- **Esquecer casos extremos:** Teste sempre dados vazios, limites e volumes grandes.

## Exercícios com soluções

### Exercício 1
Escreva um exemplo mínimo comentado demonstrando o fluxo principal de **MongoDB**, com validação e saída clara.

<details><summary><strong>Solução 1</strong></summary>

```javascript
console.log("MongoDB Connection Initialized");
```
</details>

### Exercício 2
Refatore uma solução única em **MongoDB** em duas unidades coesas (lógica e saída) tratando um caso de erro.

<details><summary><strong>Solução 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumo e pontos principais
Você agora possui um guia offline completo para **MongoDB** (Databases): objetivos, conceitos progressivos, exemplos comentados, erros comuns e exercícios resolvidos.
