# Express.js — Guia completo independente

> Referência offline autônoma — sem necessidade de site externo.

## Objetivos de aprendizado
- Compreender arquitetura, sintaxe e modelo mental de **Express.js** desde os fundamentos.
- Avançar do básico até padrões intermediários e técnicas avançadas de produção.
- Escrever, ler, depurar e refatorar código limpo e comentado com autonomia.
- Identificar armadilhas comuns, casos extremos e trade-offs de desempenho e segurança.
- Praticar imediatamente com exercícios acompanhados de soluções.

## Conceitos: do iniciante ao avançado

### Nível iniciante
- Configuração, ambiente e terminologia essencial de **Express.js**.
- Blocos básicos: entradas, saídas, estado, estruturas de dados e fluxo de controle.
- Leitura cuidadosa de erros e validação passo a passo.

### Nível intermediário
- Design modular: separação de responsabilidades e reutilização limpa.
- Tratamento de erros, validação, testes e atualizações previsíveis.
- Trabalho com dados reais, configuração e fluxos assíncronos.

### Nível avançado
- Otimização de desempenho, eficiência de recursos e escalabilidade em **Express.js**.
- Segurança, observabilidade, manutenção e prontidão para produção.
- Decisões de arquitetura: quando simplificar, compor ou abstrair.

### Módulos e mapa de lições
- **Section 1: Express Core**
  - Installation & Setup
  - Middleware Pipeline & REST Routes

## Programação Orientada a Objetos (POO) em detalhe

- **Classes / Objetos / Instâncias / Construtores / Encapsulamento / Herança / Polimorfismo / Abstração / Interfaces / Contratos / Composição**
- **Support:** `prototype-based with ES6 class syntax`
- **Diferenças nativas e limitações:** JavaScript is prototype-based; `class` is syntactic sugar over prototypes. It has no native `interface` or `abstract` keywords (use TypeScript or runtime checks). True encapsulation is supported with `#private` fields.

```javascript
class Person {
  #name; // True private field (encapsulation)
  constructor(name) { this.#name = name; } // Constructor
  get name() { return this.#name; }
  greet() { return `Hi, I'm ${this.#name}`; }
}

class Student extends Person { // Inheritance
  constructor(name, track) {
    super(name);
    this.track = track;
  }
  greet() { return `${super.greet()} studying ${this.track}`; } // Polymorphism
}

class Course { // Composition
  constructor(title, member) {
    this.title = title;
    this.member = member;
  }
  intro() { return `[${this.title}] ${this.member.greet()}`; }
}

console.log(new Course("JS ES6+", new Student("Alex", "JavaScript")).intro());
```

## Exemplos comentados executáveis
```javascript
const express = require("express");
const app = express();
console.log("Express Ready!");
```

## Erros comuns e como evitá-los
- **Pular fundamentos:** Copiar trechos em **Express.js** sem entender tipos e fluxo gera código frágil.
- **Ignorar erros:** Não tratar entradas inválidas ou nulas causa falhas silenciosas.
- **Abstração prematura:** Complexidade desnecessária prejudica a leitura.
- **Descuidar da segurança:** Confiar em entradas sem validação ou expor chaves é arriscado.
- **Esquecer casos extremos:** Teste sempre dados vazios, limites e volumes grandes.

## Exercícios com soluções

### Exercício 1
Escreva um exemplo mínimo comentado demonstrando o fluxo principal de **Express.js**, com validação e saída clara.

<details><summary><strong>Solução 1</strong></summary>

```javascript
const express = require("express");
const app = express();
console.log("Express Ready!");
```
</details>

### Exercício 2
Refatore uma solução única em **Express.js** em duas unidades coesas (lógica e saída) tratando um caso de erro.

<details><summary><strong>Solução 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumo e pontos principais
Você agora possui um guia offline completo para **Express.js** (Main Back-End Frameworks): objetivos, conceitos progressivos, exemplos comentados, erros comuns e exercícios resolvidos.
