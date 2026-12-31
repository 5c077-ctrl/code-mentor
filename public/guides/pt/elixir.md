# Elixir — Guia completo independente

> Referência offline autônoma — sem necessidade de site externo.

## Objetivos de aprendizado
- Compreender arquitetura, sintaxe e modelo mental de **Elixir** desde os fundamentos.
- Avançar do básico até padrões intermediários e técnicas avançadas de produção.
- Escrever, ler, depurar e refatorar código limpo e comentado com autonomia.
- Identificar armadilhas comuns, casos extremos e trade-offs de desempenho e segurança.
- Praticar imediatamente com exercícios acompanhados de soluções.

## Conceitos: do iniciante ao avançado

### Nível iniciante
- Configuração, ambiente e terminologia essencial de **Elixir**.
- Blocos básicos: entradas, saídas, estado, estruturas de dados e fluxo de controle.
- Leitura cuidadosa de erros e validação passo a passo.

### Nível intermediário
- Design modular: separação de responsabilidades e reutilização limpa.
- Tratamento de erros, validação, testes e atualizações previsíveis.
- Trabalho com dados reais, configuração e fluxos assíncronos.

### Nível avançado
- Otimização de desempenho, eficiência de recursos e escalabilidade em **Elixir**.
- Segurança, observabilidade, manutenção e prontidão para produção.
- Decisões de arquitetura: quando simplificar, compor ou abstrair.

### Módulos e mapa de lições
- **Section 1: Elixir Core**
  - Installation & Setup
  - Pattern Matching & Immutability

## Programação Orientada a Objetos (POO) em detalhe

- **Classes / Objetos / Instâncias / Construtores / Encapsulamento / Herança / Polimorfismo / Abstração / Interfaces / Contratos / Composição**
- **Support:** `functional immutable (no classes/inheritance)`
- **Diferenças nativas e limitações:** Elixir has no classes, objects, inheritance, or mutable state. It models data with immutable `defstruct`, polymorphism with `defprotocol`/`defimpl`, contracts with `@behaviour`/`@callback`, and composition with pipelines (`|>`) and modules.

```elixir
defprotocol Greeter do # Polymorphic interface
  def greet(entity)
end

defmodule Student do
  defstruct [:name, :track] # Immutable data structure
end

defimpl Greeter, for: Student do
  def greet(%Student{name: n, track: t}), do: "Hi, I'm #{n} (#{t})"
end

IO.puts(Greeter.greet(%Student{name: "Alex", track: "Elixir"}))
```

## Exemplos comentados executáveis
```elixir
IO.puts "Hello Elixir!"
```

## Erros comuns e como evitá-los
- **Pular fundamentos:** Copiar trechos em **Elixir** sem entender tipos e fluxo gera código frágil.
- **Ignorar erros:** Não tratar entradas inválidas ou nulas causa falhas silenciosas.
- **Abstração prematura:** Complexidade desnecessária prejudica a leitura.
- **Descuidar da segurança:** Confiar em entradas sem validação ou expor chaves é arriscado.
- **Esquecer casos extremos:** Teste sempre dados vazios, limites e volumes grandes.

## Exercícios com soluções

### Exercício 1
Escreva um exemplo mínimo comentado demonstrando o fluxo principal de **Elixir**, com validação e saída clara.

<details><summary><strong>Solução 1</strong></summary>

```elixir
IO.puts "Hello Elixir!"
```
</details>

### Exercício 2
Refatore uma solução única em **Elixir** em duas unidades coesas (lógica e saída) tratando um caso de erro.

<details><summary><strong>Solução 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumo e pontos principais
Você agora possui um guia offline completo para **Elixir** (Main Programming Languages): objetivos, conceitos progressivos, exemplos comentados, erros comuns e exercícios resolvidos.
