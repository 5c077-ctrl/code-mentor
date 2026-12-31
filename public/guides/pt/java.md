# Java — Guia completo independente

> Referência offline autônoma — sem necessidade de site externo.

## Objetivos de aprendizado
- Compreender arquitetura, sintaxe e modelo mental de **Java** desde os fundamentos.
- Avançar do básico até padrões intermediários e técnicas avançadas de produção.
- Escrever, ler, depurar e refatorar código limpo e comentado com autonomia.
- Identificar armadilhas comuns, casos extremos e trade-offs de desempenho e segurança.
- Praticar imediatamente com exercícios acompanhados de soluções.

## Conceitos: do iniciante ao avançado

### Nível iniciante
- Configuração, ambiente e terminologia essencial de **Java**.
- Blocos básicos: entradas, saídas, estado, estruturas de dados e fluxo de controle.
- Leitura cuidadosa de erros e validação passo a passo.

### Nível intermediário
- Design modular: separação de responsabilidades e reutilização limpa.
- Tratamento de erros, validação, testes e atualizações previsíveis.
- Trabalho com dados reais, configuração e fluxos assíncronos.

### Nível avançado
- Otimização de desempenho, eficiência de recursos e escalabilidade em **Java**.
- Segurança, observabilidade, manutenção e prontidão para produção.
- Decisões de arquitetura: quando simplificar, compor ou abstrair.

### Módulos e mapa de lições
- **Section 1: Java Basics & Syntax**
  - Installation & Setup
  - Java Data Types & Variables
  - Java Classes, Methods, & OOP
  - Java Collections (List, Set, Map)
  - Java Streams API & Lambdas

## Programação Orientada a Objetos (POO) em detalhe

- **Classes / Objetos / Instâncias / Construtores / Encapsulamento / Herança / Polimorfismo / Abstração / Interfaces / Contratos / Composição**
- **Support:** `full (class-based OOP)`
- **Diferenças nativas e limitações:** Java does not support multiple class inheritance (prevents diamond ambiguity); instead a class can implement multiple `interface` contracts. Primitive types exist alongside objects.

```java
interface Greeter { // Interface
    String greet();
}

abstract class Person { // Abstraction
    private final String name; // Encapsulation
    public Person(String name) { this.name = name; } // Constructor
    public String getName() { return name; }
    public abstract String role();
}

class Student extends Person implements Greeter { // Inheritance
    private final String track;
    public Student(String name, String track) {
        super(name);
        this.track = track;
    }
    @Override public String role() { return "Learner"; } // Polymorphism
    @Override public String greet() { return "Hi, I'm " + getName() + " (" + track + ")"; }
}

class Course { // Composition
    private final Greeter lead;
    public Course(Greeter lead) { this.lead = lead; }
    public void welcome() { System.out.println(lead.greet()); }
}

public class Main {
    public static void main(String[] args) {
        new Course(new Student("Alex", "Java")).welcome();
    }
}
```

## Exemplos comentados executáveis
```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello Java!");
    }
}
```

## Erros comuns e como evitá-los
- **Pular fundamentos:** Copiar trechos em **Java** sem entender tipos e fluxo gera código frágil.
- **Ignorar erros:** Não tratar entradas inválidas ou nulas causa falhas silenciosas.
- **Abstração prematura:** Complexidade desnecessária prejudica a leitura.
- **Descuidar da segurança:** Confiar em entradas sem validação ou expor chaves é arriscado.
- **Esquecer casos extremos:** Teste sempre dados vazios, limites e volumes grandes.

## Exercícios com soluções

### Exercício 1
Escreva um exemplo mínimo comentado demonstrando o fluxo principal de **Java**, com validação e saída clara.

<details><summary><strong>Solução 1</strong></summary>

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello Java!");
    }
}
```
</details>

### Exercício 2
Refatore uma solução única em **Java** em duas unidades coesas (lógica e saída) tratando um caso de erro.

<details><summary><strong>Solução 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumo e pontos principais
Você agora possui um guia offline completo para **Java** (Main Programming Languages): objetivos, conceitos progressivos, exemplos comentados, erros comuns e exercícios resolvidos.
