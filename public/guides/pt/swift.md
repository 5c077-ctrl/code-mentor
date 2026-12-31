# Swift — Guia completo independente

> Referência offline autônoma — sem necessidade de site externo.

## Objetivos de aprendizado
- Compreender arquitetura, sintaxe e modelo mental de **Swift** desde os fundamentos.
- Avançar do básico até padrões intermediários e técnicas avançadas de produção.
- Escrever, ler, depurar e refatorar código limpo e comentado com autonomia.
- Identificar armadilhas comuns, casos extremos e trade-offs de desempenho e segurança.
- Praticar imediatamente com exercícios acompanhados de soluções.

## Conceitos: do iniciante ao avançado

### Nível iniciante
- Configuração, ambiente e terminologia essencial de **Swift**.
- Blocos básicos: entradas, saídas, estado, estruturas de dados e fluxo de controle.
- Leitura cuidadosa de erros e validação passo a passo.

### Nível intermediário
- Design modular: separação de responsabilidades e reutilização limpa.
- Tratamento de erros, validação, testes e atualizações previsíveis.
- Trabalho com dados reais, configuração e fluxos assíncronos.

### Nível avançado
- Otimização de desempenho, eficiência de recursos e escalabilidade em **Swift**.
- Segurança, observabilidade, manutenção e prontidão para produção.
- Decisões de arquitetura: quando simplificar, compor ou abstrair.

### Módulos e mapa de lições
- **Section 1: Swift Core**
  - Installation & Setup
  - Swift Optionals & Protocols

## Programação Orientada a Objetos (POO) em detalhe

- **Classes / Objetos / Instâncias / Construtores / Encapsulamento / Herança / Polimorfismo / Abstração / Interfaces / Contratos / Composição**
- **Support:** `protocol-oriented + class OOP`
- **Diferenças nativas e limitações:** Swift favors value types (`struct`) and `protocol` extensions (Protocol-Oriented Programming) over deep class inheritance. Single inheritance applies only to `class` types, while both `struct` and `class` conform to protocols.

```swift
protocol Greeter { func greet() -> String } // Interface

class Person {
    private let name: String // Encapsulation
    init(name: String) { self.name = name } // Constructor
    func getName() -> String { name }
}

class Student: Person, Greeter { // Inheritance + Protocol
    private let track: String
    init(name: String, track: String) {
        self.track = track
        super.init(name: name)
    }
    func greet() -> String { "Hi, I'm \(getName()) (\(track))" }
}

struct Course { let lead: Greeter } // Composition
print(Course(lead: Student(name: "Alex", track: "Swift")).lead.greet())
```

## Exemplos comentados executáveis
```swift
print("Hello Swift!")
```

## Erros comuns e como evitá-los
- **Pular fundamentos:** Copiar trechos em **Swift** sem entender tipos e fluxo gera código frágil.
- **Ignorar erros:** Não tratar entradas inválidas ou nulas causa falhas silenciosas.
- **Abstração prematura:** Complexidade desnecessária prejudica a leitura.
- **Descuidar da segurança:** Confiar em entradas sem validação ou expor chaves é arriscado.
- **Esquecer casos extremos:** Teste sempre dados vazios, limites e volumes grandes.

## Exercícios com soluções

### Exercício 1
Escreva um exemplo mínimo comentado demonstrando o fluxo principal de **Swift**, com validação e saída clara.

<details><summary><strong>Solução 1</strong></summary>

```swift
print("Hello Swift!")
```
</details>

### Exercício 2
Refatore uma solução única em **Swift** em duas unidades coesas (lógica e saída) tratando um caso de erro.

<details><summary><strong>Solução 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumo e pontos principais
Você agora possui um guia offline completo para **Swift** (Main Programming Languages): objetivos, conceitos progressivos, exemplos comentados, erros comuns e exercícios resolvidos.
