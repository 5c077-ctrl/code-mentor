# Rust — Guia completo independente

> Referência offline autônoma — sem necessidade de site externo.

## Objetivos de aprendizado
- Compreender arquitetura, sintaxe e modelo mental de **Rust** desde os fundamentos.
- Avançar do básico até padrões intermediários e técnicas avançadas de produção.
- Escrever, ler, depurar e refatorar código limpo e comentado com autonomia.
- Identificar armadilhas comuns, casos extremos e trade-offs de desempenho e segurança.
- Praticar imediatamente com exercícios acompanhados de soluções.

## Conceitos: do iniciante ao avançado

### Nível iniciante
- Configuração, ambiente e terminologia essencial de **Rust**.
- Blocos básicos: entradas, saídas, estado, estruturas de dados e fluxo de controle.
- Leitura cuidadosa de erros e validação passo a passo.

### Nível intermediário
- Design modular: separação de responsabilidades e reutilização limpa.
- Tratamento de erros, validação, testes e atualizações previsíveis.
- Trabalho com dados reais, configuração e fluxos assíncronos.

### Nível avançado
- Otimização de desempenho, eficiência de recursos e escalabilidade em **Rust**.
- Segurança, observabilidade, manutenção e prontidão para produção.
- Decisões de arquitetura: quando simplificar, compor ou abstrair.

### Módulos e mapa de lições
- **Section 1: Rust Core**
  - Installation & Setup
  - Rust Ownership & Borrowing

## Programação Orientada a Objetos (POO) em detalhe

- **Classes / Objetos / Instâncias / Construtores / Encapsulamento / Herança / Polimorfismo / Abstração / Interfaces / Contratos / Composição**
- **Support:** `struct + trait (no classes/inheritance)`
- **Diferenças nativas e limitações:** Rust has no classes or classical inheritance. It uses `struct`/`enum` for data, `impl` blocks with `new()` associated functions, module visibility (`pub`) for encapsulation, `trait` definitions for interfaces/abstraction, and generics or trait objects (`dyn Trait`) for polymorphism. Composition is the default.

```rust
trait Greeter { // Interface / Abstraction
    fn greet(&self) -> String;
}

struct Person { name: String } // Encapsulation (private by default)
impl Person {
    fn new(name: &str) -> Self { Self { name: name.to_string() } }
    fn name(&self) -> &str { &self.name }
}

struct Student { person: Person, track: String } // Composition
impl Greeter for Student { // Polymorphism via trait impl
    fn greet(&self) -> String {
        format!("Hi, I'm {} ({})", self.person.name(), self.track)
    }
}

fn introduce(g: &dyn Greeter) { println!("{}", g.greet()); }

fn main() {
    let s = Student { person: Person::new("Alex"), track: "Rust".into() };
    introduce(&s);
}
```

## Exemplos comentados executáveis
```rust
fn main() {
    println!("Hello Rust!");
}
```

## Erros comuns e como evitá-los
- **Pular fundamentos:** Copiar trechos em **Rust** sem entender tipos e fluxo gera código frágil.
- **Ignorar erros:** Não tratar entradas inválidas ou nulas causa falhas silenciosas.
- **Abstração prematura:** Complexidade desnecessária prejudica a leitura.
- **Descuidar da segurança:** Confiar em entradas sem validação ou expor chaves é arriscado.
- **Esquecer casos extremos:** Teste sempre dados vazios, limites e volumes grandes.

## Exercícios com soluções

### Exercício 1
Escreva um exemplo mínimo comentado demonstrando o fluxo principal de **Rust**, com validação e saída clara.

<details><summary><strong>Solução 1</strong></summary>

```rust
fn main() {
    println!("Hello Rust!");
}
```
</details>

### Exercício 2
Refatore uma solução única em **Rust** em duas unidades coesas (lógica e saída) tratando um caso de erro.

<details><summary><strong>Solução 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumo e pontos principais
Você agora possui um guia offline completo para **Rust** (Main Programming Languages): objetivos, conceitos progressivos, exemplos comentados, erros comuns e exercícios resolvidos.
