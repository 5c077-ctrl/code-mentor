# GCP Cloud Engineer — Guia completo independente

> Referência offline autônoma — sem necessidade de site externo.

## Objetivos de aprendizado
- Compreender arquitetura, sintaxe e modelo mental de **GCP Cloud Engineer** desde os fundamentos.
- Avançar do básico até padrões intermediários e técnicas avançadas de produção.
- Escrever, ler, depurar e refatorar código limpo e comentado com autonomia.
- Identificar armadilhas comuns, casos extremos e trade-offs de desempenho e segurança.
- Praticar imediatamente com exercícios acompanhados de soluções.

## Conceitos: do iniciante ao avançado

### Nível iniciante
- Configuração, ambiente e terminologia essencial de **GCP Cloud Engineer**.
- Blocos básicos: entradas, saídas, estado, estruturas de dados e fluxo de controle.
- Leitura cuidadosa de erros e validação passo a passo.

### Nível intermediário
- Design modular: separação de responsabilidades e reutilização limpa.
- Tratamento de erros, validação, testes e atualizações previsíveis.
- Trabalho com dados reais, configuração e fluxos assíncronos.

### Nível avançado
- Otimização de desempenho, eficiência de recursos e escalabilidade em **GCP Cloud Engineer**.
- Segurança, observabilidade, manutenção e prontidão para produção.
- Decisões de arquitetura: quando simplificar, compor ou abstrair.

### Módulos e mapa de lições
- **Module 1: GCP Resource Hierarchy & IAM**
  - Installation & Setup
  - GCP Resource Hierarchy (Organization, Folders, Projects)
  - GCP IAM Roles (Primitive, Predefined, Custom)
  - Service Accounts & Key Management
  - Google Cloud Console & Cloud Shell Integration
- **Module 2: Compute Engine, Cloud Run & Storage**
  - Google Compute Engine (GCE Virtual Machines)
  - Google Cloud Run (Serverless Container Platform)
  - Google Cloud Storage (GCS Buckets & Lifecycle)
  - Google Kubernetes Engine (GKE Autopilot)
  - VPC Networks, Subnets & Cloud Armor Firewall
- **Module 3: BigQuery, Monitoring & Certification Prep**
  - BigQuery Data Warehouse & SQL Analytics
  - Google Cloud Operations Suite (Cloud Logging & Monitoring)
  - Cloud Pub/Sub & Cloud Functions
  - Terraform Infrastructure as Code for GCP
  - GCP Associate Cloud Engineer Capstone Exam Prep

## Exemplos comentados executáveis
```bash
gcloud config list
gcloud auth list
```

## Erros comuns e como evitá-los
- **Pular fundamentos:** Copiar trechos em **GCP Cloud Engineer** sem entender tipos e fluxo gera código frágil.
- **Ignorar erros:** Não tratar entradas inválidas ou nulas causa falhas silenciosas.
- **Abstração prematura:** Complexidade desnecessária prejudica a leitura.
- **Descuidar da segurança:** Confiar em entradas sem validação ou expor chaves é arriscado.
- **Esquecer casos extremos:** Teste sempre dados vazios, limites e volumes grandes.

## Exercícios com soluções

### Exercício 1
Escreva um exemplo mínimo comentado demonstrando o fluxo principal de **GCP Cloud Engineer**, com validação e saída clara.

<details><summary><strong>Solução 1</strong></summary>

```bash
gcloud config list
gcloud auth list
```
</details>

### Exercício 2
Refatore uma solução única em **GCP Cloud Engineer** em duas unidades coesas (lógica e saída) tratando um caso de erro.

<details><summary><strong>Solução 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumo e pontos principais
Você agora possui um guia offline completo para **GCP Cloud Engineer** (Cloud Computing): objetivos, conceitos progressivos, exemplos comentados, erros comuns e exercícios resolvidos.
