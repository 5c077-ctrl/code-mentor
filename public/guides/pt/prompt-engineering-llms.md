# Prompt Engineering & LLMs — Guia completo independente

> Referência offline autônoma — sem necessidade de site externo.

## Objetivos de aprendizado
- Compreender arquitetura, sintaxe e modelo mental de **Prompt Engineering & LLMs** desde os fundamentos.
- Avançar do básico até padrões intermediários e técnicas avançadas de produção.
- Escrever, ler, depurar e refatorar código limpo e comentado com autonomia.
- Identificar armadilhas comuns, casos extremos e trade-offs de desempenho e segurança.
- Praticar imediatamente com exercícios acompanhados de soluções.

## Conceitos: do iniciante ao avançado

### Nível iniciante
- Configuração, ambiente e terminologia essencial de **Prompt Engineering & LLMs**.
- Blocos básicos: entradas, saídas, estado, estruturas de dados e fluxo de controle.
- Leitura cuidadosa de erros e validação passo a passo.

### Nível intermediário
- Design modular: separação de responsabilidades e reutilização limpa.
- Tratamento de erros, validação, testes e atualizações previsíveis.
- Trabalho com dados reais, configuração e fluxos assíncronos.

### Nível avançado
- Otimização de desempenho, eficiência de recursos e escalabilidade em **Prompt Engineering & LLMs**.
- Segurança, observabilidade, manutenção e prontidão para produção.
- Decisões de arquitetura: quando simplificar, compor ou abstrair.

### Módulos e mapa de lições
- **Module 1: Prompt Techniques & Architecture**
  - Installation & Setup
  - Zero-Shot vs Few-Shot Prompting
  - Chain-of-Thought (CoT) & Reasoning Prompts
  - System Prompts & Persona Instruction
  - Structuring JSON & XML Output from LLMs
- **Module 2: RAG (Retrieval-Augmented Generation)**
  - Understanding RAG Architecture
  - Vector Embeddings & Vector Databases (Chroma, Pinecone)
  - Document Chunking & Text Splitting Strategies
  - Building RAG with LangChain & LlamaIndex
  - Evaluating RAG Hallucinations & Faithfulness
- **Module 3: Autonomous AI Agents & Production LLMs**
  - Autonomous AI Agents & Tool Calling (Function Calling)
  - ReAct Pattern (Reasoning + Acting Loops)
  - Preventing Prompt Injection & Guardrails
  - LLM Cost Optimization & Caching
  - AI Masterclass Capstone: Autonomous Pair-Programming Agent

## Notas completas de IA & Machine Learning

### 1. Fundamentos de Machine Learning
- **Paradigmas:** Aprendizado supervisionado (classificação, regressão), não supervisionado (clustering) e por reforço.
- **Fluxo:** Dados → limpeza e features → treino/validação/teste → treinamento → métricas (precisão, recall, F1, RMSE) → monitoramento.
- **Generalização:** Evitar **overfitting** (regularização, dropout, validação cruzada) e **underfitting**.

### 2. Redes neurais e Deep Learning
- **Bases:** Neurônios com ativações (`ReLU`, `GELU`, `Sigmoid`, `Softmax`).
- **Treino:** Forward pass → função de perda → **backpropagation** → otimizadores (`SGD`, `AdamW`).
- **Arquiteturas:** MLP, CNN, RNN/LSTM e **Transformers** (autoatenção).

### 3. Grandes modelos de linguagem (LLMs)
- **Funcionamento:** Tokenização → **embeddings** → Transformers prevendo o próximo token.
- **Ciclo:** Pré-treinamento → fine-tuning supervisionado → alinhamento (RLHF / DPO).
- **Controles:** `temperature`, `top_p`, prompt de sistema e **janela de contexto**; atenção a **alucinações**.

### 4. Engenharia de prompts
- **Técnicas:** **Zero-shot**, **few-shot**, **Chain-of-Thought** e **saídas estruturadas** (JSON).
- **Confiabilidade:** Dividir tarefas complexas, definir formato e avaliar com casos de teste.

### 5. Geração aumentada por recuperação (RAG)
- **Arquitetura:** **Chunking** → **embeddings** → banco vetorial (+ busca híbrida BM25) → contexto top-k → resposta com **citações**.
- **Riscos:** Chunking ruim, contexto ausente e prompt injection em documentos recuperados.

### 6. Ética em IA, segurança e uso responsável
- **Viés e equidade**, **privacidade (PII)**, **transparência**, **direitos autorais**, **impacto ambiental** e **supervisão humana**.

## Exemplos comentados executáveis
```python
import os
print("API Key Configured:", bool(os.getenv("ANTHROPIC_API_KEY")))
```

## Erros comuns e como evitá-los
- **Pular fundamentos:** Copiar trechos em **Prompt Engineering & LLMs** sem entender tipos e fluxo gera código frágil.
- **Ignorar erros:** Não tratar entradas inválidas ou nulas causa falhas silenciosas.
- **Abstração prematura:** Complexidade desnecessária prejudica a leitura.
- **Descuidar da segurança:** Confiar em entradas sem validação ou expor chaves é arriscado.
- **Esquecer casos extremos:** Teste sempre dados vazios, limites e volumes grandes.

## Exercícios com soluções

### Exercício 1
Escreva um exemplo mínimo comentado demonstrando o fluxo principal de **Prompt Engineering & LLMs**, com validação e saída clara.

<details><summary><strong>Solução 1</strong></summary>

```python
import os
print("API Key Configured:", bool(os.getenv("ANTHROPIC_API_KEY")))
```
</details>

### Exercício 2
Refatore uma solução única em **Prompt Engineering & LLMs** em duas unidades coesas (lógica e saída) tratando um caso de erro.

<details><summary><strong>Solução 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumo e pontos principais
Você agora possui um guia offline completo para **Prompt Engineering & LLMs** (AI & Machine Learning): objetivos, conceitos progressivos, exemplos comentados, erros comuns e exercícios resolvidos.
