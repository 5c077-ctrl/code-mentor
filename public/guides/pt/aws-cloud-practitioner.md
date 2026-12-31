# AWS Cloud Practitioner — Guia completo independente

> Referência offline autônoma — sem necessidade de site externo.

## Objetivos de aprendizado
- Compreender arquitetura, sintaxe e modelo mental de **AWS Cloud Practitioner** desde os fundamentos.
- Avançar do básico até padrões intermediários e técnicas avançadas de produção.
- Escrever, ler, depurar e refatorar código limpo e comentado com autonomia.
- Identificar armadilhas comuns, casos extremos e trade-offs de desempenho e segurança.
- Praticar imediatamente com exercícios acompanhados de soluções.

## Conceitos: do iniciante ao avançado

### Nível iniciante
- Configuração, ambiente e terminologia essencial de **AWS Cloud Practitioner**.
- Blocos básicos: entradas, saídas, estado, estruturas de dados e fluxo de controle.
- Leitura cuidadosa de erros e validação passo a passo.

### Nível intermediário
- Design modular: separação de responsabilidades e reutilização limpa.
- Tratamento de erros, validação, testes e atualizações previsíveis.
- Trabalho com dados reais, configuração e fluxos assíncronos.

### Nível avançado
- Otimização de desempenho, eficiência de recursos e escalabilidade em **AWS Cloud Practitioner**.
- Segurança, observabilidade, manutenção e prontidão para produção.
- Decisões de arquitetura: quando simplificar, compor ou abstrair.

### Módulos e mapa de lições
- **Module 1: Cloud Concepts & IAM Security**
  - Installation & Setup
  - Cloud Computing Economics & Shared Responsibility Model
  - Identity & Access Management (IAM Users, Groups, Roles)
  - AWS Global Infrastructure (Regions, AZs, Edge Locations)
  - AWS Billing & Cost Management (Budgets, Cost Explorer)
- **Module 2: Compute, Storage & Networking**
  - Amazon EC2 & Elastic Block Store (EBS)
  - Amazon S3 Storage Classes & Bucket Policies
  - Virtual Private Cloud (VPC), Subnets & Security Groups
  - Managed Databases (RDS, DynamoDB, ElastiCache)
  - Load Balancing & Auto Scaling (ALB & ASG)
- **Module 3: Serverless & Architectural Framework**
  - Serverless Computing (AWS Lambda & API Gateway)
  - Content Delivery & DNS (CloudFront & Route 53)
  - AWS Monitoring & Auditing (CloudWatch & CloudTrail)
  - AWS Well-Architected Framework Pillars
  - AWS Cloud Practitioner Capstone Exam Prep

## Exemplos comentados executáveis
```bash
aws sts get-caller-identity
```

## Erros comuns e como evitá-los
- **Pular fundamentos:** Copiar trechos em **AWS Cloud Practitioner** sem entender tipos e fluxo gera código frágil.
- **Ignorar erros:** Não tratar entradas inválidas ou nulas causa falhas silenciosas.
- **Abstração prematura:** Complexidade desnecessária prejudica a leitura.
- **Descuidar da segurança:** Confiar em entradas sem validação ou expor chaves é arriscado.
- **Esquecer casos extremos:** Teste sempre dados vazios, limites e volumes grandes.

## Exercícios com soluções

### Exercício 1
Escreva um exemplo mínimo comentado demonstrando o fluxo principal de **AWS Cloud Practitioner**, com validação e saída clara.

<details><summary><strong>Solução 1</strong></summary>

```bash
aws sts get-caller-identity
```
</details>

### Exercício 2
Refatore uma solução única em **AWS Cloud Practitioner** em duas unidades coesas (lógica e saída) tratando um caso de erro.

<details><summary><strong>Solução 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumo e pontos principais
Você agora possui um guia offline completo para **AWS Cloud Practitioner** (Cloud Computing): objetivos, conceitos progressivos, exemplos comentados, erros comuns e exercícios resolvidos.
