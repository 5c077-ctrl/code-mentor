# C Language — Guia completo independente

> Referência offline autônoma — sem necessidade de site externo.

## Objetivos de aprendizado
- Compreender arquitetura, sintaxe e modelo mental de **C Language** desde os fundamentos.
- Avançar do básico até padrões intermediários e técnicas avançadas de produção.
- Escrever, ler, depurar e refatorar código limpo e comentado com autonomia.
- Identificar armadilhas comuns, casos extremos e trade-offs de desempenho e segurança.
- Praticar imediatamente com exercícios acompanhados de soluções.

## Conceitos: do iniciante ao avançado

### Nível iniciante
- Configuração, ambiente e terminologia essencial de **C Language**.
- Blocos básicos: entradas, saídas, estado, estruturas de dados e fluxo de controle.
- Leitura cuidadosa de erros e validação passo a passo.

### Nível intermediário
- Design modular: separação de responsabilidades e reutilização limpa.
- Tratamento de erros, validação, testes e atualizações previsíveis.
- Trabalho com dados reais, configuração e fluxos assíncronos.

### Nível avançado
- Otimização de desempenho, eficiência de recursos e escalabilidade em **C Language**.
- Segurança, observabilidade, manutenção e prontidão para produção.
- Decisões de arquitetura: quando simplificar, compor ou abstrair.

### Módulos e mapa de lições
- **Section 1: C Programming Core**
  - Installation & Setup
  - Dynamic Memory: malloc, free, & realloc

## Programação Orientada a Objetos (POO) em detalhe

- **Classes / Objetos / Instâncias / Construtores / Encapsulamento / Herança / Polimorfismo / Abstração / Interfaces / Contratos / Composição**
- **Support:** `simulated (procedural — no native OOP)`
- **Diferenças nativas e limitações:** C lacks native classes, constructors, access modifiers, inheritance, polymorphism, and interfaces. You emulate them using `struct` (data), opaque pointers in headers (encapsulation), init/destroy functions (constructors/destructors), function pointer tables / vtables (polymorphism/interfaces), and struct embedding (composition).

```c
#include <stdio.h>

typedef struct Greeter Greeter;
struct Greeter { // Simulated interface (vtable)
    void (*greet)(const Greeter* self);
};

typedef struct { // Simulated class via struct + composition
    Greeter base;
    const char* name;
} Student;

void student_greet(const Greeter* self) {
    const Student* s = (const Student*)self;
    printf("Hi, I'm %s (C OOP pattern)\n", s->name);
}

Student Student_create(const char* name) { // Simulated constructor
    Student s = { { student_greet }, name };
    return s;
}

int main(void) {
    Student s = Student_create("Alex");
    s.base.greet((const Greeter*)&s); // Polymorphic call
    return 0;
}
```

## Exemplos comentados executáveis
```c
#include <stdio.h>
int main() {
    printf("Hello C!\n");
    return 0;
}
```

## Erros comuns e como evitá-los
- **Pular fundamentos:** Copiar trechos em **C Language** sem entender tipos e fluxo gera código frágil.
- **Ignorar erros:** Não tratar entradas inválidas ou nulas causa falhas silenciosas.
- **Abstração prematura:** Complexidade desnecessária prejudica a leitura.
- **Descuidar da segurança:** Confiar em entradas sem validação ou expor chaves é arriscado.
- **Esquecer casos extremos:** Teste sempre dados vazios, limites e volumes grandes.

## Exercícios com soluções

### Exercício 1
Escreva um exemplo mínimo comentado demonstrando o fluxo principal de **C Language**, com validação e saída clara.

<details><summary><strong>Solução 1</strong></summary>

```c
#include <stdio.h>
int main() {
    printf("Hello C!\n");
    return 0;
}
```
</details>

### Exercício 2
Refatore uma solução única em **C Language** em duas unidades coesas (lógica e saída) tratando um caso de erro.

<details><summary><strong>Solução 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumo e pontos principais
Você agora possui um guia offline completo para **C Language** (Main Programming Languages): objetivos, conceitos progressivos, exemplos comentados, erros comuns e exercícios resolvidos.
