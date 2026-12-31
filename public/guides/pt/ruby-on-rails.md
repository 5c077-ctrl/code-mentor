# Ruby on Rails — Guia completo independente

> Referência offline autônoma — sem necessidade de site externo.

## Objetivos de aprendizado
- Compreender arquitetura, sintaxe e modelo mental de **Ruby on Rails** desde os fundamentos.
- Avançar do básico até padrões intermediários e técnicas avançadas de produção.
- Escrever, ler, depurar e refatorar código limpo e comentado com autonomia.
- Identificar armadilhas comuns, casos extremos e trade-offs de desempenho e segurança.
- Praticar imediatamente com exercícios acompanhados de soluções.

## Conceitos: do iniciante ao avançado

### Nível iniciante
- Configuração, ambiente e terminologia essencial de **Ruby on Rails**.
- Blocos básicos: entradas, saídas, estado, estruturas de dados e fluxo de controle.
- Leitura cuidadosa de erros e validação passo a passo.

### Nível intermediário
- Design modular: separação de responsabilidades e reutilização limpa.
- Tratamento de erros, validação, testes e atualizações previsíveis.
- Trabalho com dados reais, configuração e fluxos assíncronos.

### Nível avançado
- Otimização de desempenho, eficiência de recursos e escalabilidade em **Ruby on Rails**.
- Segurança, observabilidade, manutenção e prontidão para produção.
- Decisões de arquitetura: quando simplificar, compor ou abstrair.

### Módulos e mapa de lições
- **Section 1: Rails Conventions**
  - Installation & Setup
  - Active Record & MVC Pattern

## Programação Orientada a Objetos (POO) em detalhe

- **Classes / Objetos / Instâncias / Construtores / Encapsulamento / Herança / Polimorfismo / Abstração / Interfaces / Contratos / Composição**
- **Support:** `pure object-oriented (mixins)`
- **Diferenças nativas e limitações:** Everything in Ruby is an object. Ruby has single class inheritance and no `interface`/`abstract` keywords; it uses `module` mixins for shared behavior and duck typing for polymorphism.

```ruby
module Greeter # Mixin / Interface-like contract
  def greet; raise NotImplementedError; end
end

class Person
  attr_reader :name # Encapsulation
  def initialize(name) = @name = name # Constructor
end

class Student < Person # Inheritance
  include Greeter
  def initialize(name, track)
    super(name)
    @track = track
  end
  def greet = "Hi, I'm #{@name} (#{@track})" # Polymorphism
end

class Course # Composition
  def initialize(lead) = @lead = lead
  def intro = @lead.greet
end

puts Course.new(Student.new("Alex", "Ruby")).intro
```

## Exemplos comentados executáveis
```ruby
puts "Rails Engine Loaded"
```

## Erros comuns e como evitá-los
- **Pular fundamentos:** Copiar trechos em **Ruby on Rails** sem entender tipos e fluxo gera código frágil.
- **Ignorar erros:** Não tratar entradas inválidas ou nulas causa falhas silenciosas.
- **Abstração prematura:** Complexidade desnecessária prejudica a leitura.
- **Descuidar da segurança:** Confiar em entradas sem validação ou expor chaves é arriscado.
- **Esquecer casos extremos:** Teste sempre dados vazios, limites e volumes grandes.

## Exercícios com soluções

### Exercício 1
Escreva um exemplo mínimo comentado demonstrando o fluxo principal de **Ruby on Rails**, com validação e saída clara.

<details><summary><strong>Solução 1</strong></summary>

```ruby
puts "Rails Engine Loaded"
```
</details>

### Exercício 2
Refatore uma solução única em **Ruby on Rails** em duas unidades coesas (lógica e saída) tratando um caso de erro.

<details><summary><strong>Solução 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumo e pontos principais
Você agora possui um guia offline completo para **Ruby on Rails** (Main Back-End Frameworks): objetivos, conceitos progressivos, exemplos comentados, erros comuns e exercícios resolvidos.
