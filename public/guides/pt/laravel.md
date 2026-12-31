# Laravel — Guia completo independente

> Referência offline autônoma — sem necessidade de site externo.

## Objetivos de aprendizado
- Compreender arquitetura, sintaxe e modelo mental de **Laravel** desde os fundamentos.
- Avançar do básico até padrões intermediários e técnicas avançadas de produção.
- Escrever, ler, depurar e refatorar código limpo e comentado com autonomia.
- Identificar armadilhas comuns, casos extremos e trade-offs de desempenho e segurança.
- Praticar imediatamente com exercícios acompanhados de soluções.

## Conceitos: do iniciante ao avançado

### Nível iniciante
- Configuração, ambiente e terminologia essencial de **Laravel**.
- Blocos básicos: entradas, saídas, estado, estruturas de dados e fluxo de controle.
- Leitura cuidadosa de erros e validação passo a passo.

### Nível intermediário
- Design modular: separação de responsabilidades e reutilização limpa.
- Tratamento de erros, validação, testes e atualizações previsíveis.
- Trabalho com dados reais, configuração e fluxos assíncronos.

### Nível avançado
- Otimização de desempenho, eficiência de recursos e escalabilidade em **Laravel**.
- Segurança, observabilidade, manutenção e prontidão para produção.
- Decisões de arquitetura: quando simplificar, compor ou abstrair.

### Módulos e mapa de lições
- **Section 1: Laravel Basics**
  - Installation & Setup
  - Laravel Routing, Controllers, & Eloquent ORM

## Programação Orientada a Objetos (POO) em detalhe

- **Classes / Objetos / Instâncias / Construtores / Encapsulamento / Herança / Polimorfismo / Abstração / Interfaces / Contratos / Composição**
- **Support:** `full class-based OOP + traits`
- **Diferenças nativas e limitações:** PHP supports single inheritance, `interface`, `abstract class`, `public`/`protected`/`private` visibility, constructors (`__construct`), and `trait` mixins for horizontal code reuse (avoiding multiple inheritance).

```php
<?php
interface Greeter { public function greet(): string; }

abstract class Person {
    public function __construct(private string $name) {} // Encapsulation + Constructor
    public function getName(): string { return $this->name; }
}

class Student extends Person implements Greeter { // Inheritance
    public function __construct(string $name, private string $track) {
        parent::__construct($name);
    }
    public function greet(): string {
        return "Hi, I'm {$this->getName()} ({$this->track})";
    }
}

echo (new Student("Alex", "PHP"))->greet() . PHP_EOL;
```

## Exemplos comentados executáveis
```php
<?php echo "Laravel CLI Ready"; ?>
```

## Erros comuns e como evitá-los
- **Pular fundamentos:** Copiar trechos em **Laravel** sem entender tipos e fluxo gera código frágil.
- **Ignorar erros:** Não tratar entradas inválidas ou nulas causa falhas silenciosas.
- **Abstração prematura:** Complexidade desnecessária prejudica a leitura.
- **Descuidar da segurança:** Confiar em entradas sem validação ou expor chaves é arriscado.
- **Esquecer casos extremos:** Teste sempre dados vazios, limites e volumes grandes.

## Exercícios com soluções

### Exercício 1
Escreva um exemplo mínimo comentado demonstrando o fluxo principal de **Laravel**, com validação e saída clara.

<details><summary><strong>Solução 1</strong></summary>

```php
<?php echo "Laravel CLI Ready"; ?>
```
</details>

### Exercício 2
Refatore uma solução única em **Laravel** em duas unidades coesas (lógica e saída) tratando um caso de erro.

<details><summary><strong>Solução 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumo e pontos principais
Você agora possui um guia offline completo para **Laravel** (Main Back-End Frameworks): objetivos, conceitos progressivos, exemplos comentados, erros comuns e exercícios resolvidos.
