# Serverless Architecture — Guia completo independente

> Referência offline autônoma — sem necessidade de site externo.

## Objetivos de aprendizado
- Compreender arquitetura, sintaxe e modelo mental de **Serverless Architecture** desde os fundamentos.
- Avançar do básico até padrões intermediários e técnicas avançadas de produção.
- Escrever, ler, depurar e refatorar código limpo e comentado com autonomia.
- Identificar armadilhas comuns, casos extremos e trade-offs de desempenho e segurança.
- Praticar imediatamente com exercícios acompanhados de soluções.

## Conceitos: do iniciante ao avançado

### Nível iniciante
- Configuração, ambiente e terminologia essencial de **Serverless Architecture**.
- Blocos básicos: entradas, saídas, estado, estruturas de dados e fluxo de controle.
- Leitura cuidadosa de erros e validação passo a passo.

### Nível intermediário
- Design modular: separação de responsabilidades e reutilização limpa.
- Tratamento de erros, validação, testes e atualizações previsíveis.
- Trabalho com dados reais, configuração e fluxos assíncronos.

### Nível avançado
- Otimização de desempenho, eficiência de recursos e escalabilidade em **Serverless Architecture**.
- Segurança, observabilidade, manutenção e prontidão para produção.
- Decisões de arquitetura: quando simplificar, compor ou abstrair.

### Módulos e mapa de lições
- **Module 1: Serverless Framework & Event-Driven Design**
  - Installation & Setup
  - Event-Driven Architecture Principles
  - AWS Lambda Handler & Context (`event`, `context`)
  - API Gateway Integration & HTTP Endpoints
  - DynamoDB Single-Table Design & Serverless Persistence
- **Module 2: Event Queues & Orchestration**
  - Asynchronous Messaging with Amazon SQS & SNS
  - AWS Step Functions State Machines
  - Optimizing Cold Starts & Provisioned Concurrency
  - Serverless Environment Variables & SSM Parameter Store
  - Monitoring Serverless Systems (AWS X-Ray & CloudWatch)
- **Module 3: Enterprise Serverless & CI/CD**
  - Automated Serverless Testing (Local & Integration Tests)
  - CI/CD Pipelines for Serverless Applications
  - Infrastructure as Code (IaC) with AWS CDK / Terraform
  - Serverless Security Best Practices & Least Privilege IAM
  - Serverless Architecture Capstone: Global E-Commerce Event System

## Exemplos comentados executáveis
```yaml
service: my-service
provider:
  name: aws
  runtime: nodejs18.x
functions:
  hello:
    handler: handler.hello
```

## Erros comuns e como evitá-los
- **Pular fundamentos:** Copiar trechos em **Serverless Architecture** sem entender tipos e fluxo gera código frágil.
- **Ignorar erros:** Não tratar entradas inválidas ou nulas causa falhas silenciosas.
- **Abstração prematura:** Complexidade desnecessária prejudica a leitura.
- **Descuidar da segurança:** Confiar em entradas sem validação ou expor chaves é arriscado.
- **Esquecer casos extremos:** Teste sempre dados vazios, limites e volumes grandes.

## Exercícios com soluções

### Exercício 1
Escreva um exemplo mínimo comentado demonstrando o fluxo principal de **Serverless Architecture**, com validação e saída clara.

<details><summary><strong>Solução 1</strong></summary>

```yaml
service: my-service
provider:
  name: aws
  runtime: nodejs18.x
functions:
  hello:
    handler: handler.hello
```
</details>

### Exercício 2
Refatore uma solução única em **Serverless Architecture** em duas unidades coesas (lógica e saída) tratando um caso de erro.

<details><summary><strong>Solução 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumo e pontos principais
Você agora possui um guia offline completo para **Serverless Architecture** (Cloud Computing): objetivos, conceitos progressivos, exemplos comentados, erros comuns e exercícios resolvidos.
