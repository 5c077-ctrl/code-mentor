# Flutter — Guia completo independente

> Referência offline autônoma — sem necessidade de site externo.

## Objetivos de aprendizado
- Compreender arquitetura, sintaxe e modelo mental de **Flutter** desde os fundamentos.
- Avançar do básico até padrões intermediários e técnicas avançadas de produção.
- Escrever, ler, depurar e refatorar código limpo e comentado com autonomia.
- Identificar armadilhas comuns, casos extremos e trade-offs de desempenho e segurança.
- Praticar imediatamente com exercícios acompanhados de soluções.

## Conceitos: do iniciante ao avançado

### Nível iniciante
- Configuração, ambiente e terminologia essencial de **Flutter**.
- Blocos básicos: entradas, saídas, estado, estruturas de dados e fluxo de controle.
- Leitura cuidadosa de erros e validação passo a passo.

### Nível intermediário
- Design modular: separação de responsabilidades e reutilização limpa.
- Tratamento de erros, validação, testes e atualizações previsíveis.
- Trabalho com dados reais, configuração e fluxos assíncronos.

### Nível avançado
- Otimização de desempenho, eficiência de recursos e escalabilidade em **Flutter**.
- Segurança, observabilidade, manutenção e prontidão para produção.
- Decisões de arquitetura: quando simplificar, compor ou abstrair.

### Módulos e mapa de lições
- **Section 1: Flutter & Dart Foundations**
  - Installation & Setup
  - Stateless vs Stateful Widgets

## Programação Orientada a Objetos (POO) em detalhe

- **Classes / Objetos / Instâncias / Construtores / Encapsulamento / Herança / Polimorfismo / Abstração / Interfaces / Contratos / Composição**
- **Support:** `full (classes closed by default)`
- **Diferenças nativas e limitações:** Kotlin classes and methods are `final` by default (you must mark them `open` to inherit/override). Supports `interface` with default methods, `abstract class`, `data class`, and delegation (`by`) for effortless composition.

```kotlin
interface Greeter { fun greet(): String }

open class Person(val name: String) // Must be open for inheritance

class Student(name: String, private val track: String) : Person(name), Greeter {
    override fun greet() = "Hi, I'm $name ($track)"
}

class Course(private val greeter: Greeter) : Greeter by greeter // Composition via delegation

fun main() {
    println(Course(Student("Alex", "Kotlin")).greet())
}
```

## Exemplos comentados executáveis
```dart
import "package:flutter/material.dart";
void main() => print("Flutter SDK Ready!");
```

## Erros comuns e como evitá-los
- **Pular fundamentos:** Copiar trechos em **Flutter** sem entender tipos e fluxo gera código frágil.
- **Ignorar erros:** Não tratar entradas inválidas ou nulas causa falhas silenciosas.
- **Abstração prematura:** Complexidade desnecessária prejudica a leitura.
- **Descuidar da segurança:** Confiar em entradas sem validação ou expor chaves é arriscado.
- **Esquecer casos extremos:** Teste sempre dados vazios, limites e volumes grandes.

## Exercícios com soluções

### Exercício 1
Escreva um exemplo mínimo comentado demonstrando o fluxo principal de **Flutter**, com validação e saída clara.

<details><summary><strong>Solução 1</strong></summary>

```kotlin
import "package:flutter/material.dart";
void main() => print("Flutter SDK Ready!");
```
</details>

### Exercício 2
Refatore uma solução única em **Flutter** em duas unidades coesas (lógica e saída) tratando um caso de erro.

<details><summary><strong>Solução 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumo e pontos principais
Você agora possui um guia offline completo para **Flutter** (Learn Mobile Apps Development): objetivos, conceitos progressivos, exemplos comentados, erros comuns e exercícios resolvidos.
