# Web Application Security — Guia completo independente

> Referência offline autônoma — sem necessidade de site externo.

## Objetivos de aprendizado
- Compreender arquitetura, sintaxe e modelo mental de **Web Application Security** desde os fundamentos.
- Avançar do básico até padrões intermediários e técnicas avançadas de produção.
- Escrever, ler, depurar e refatorar código limpo e comentado com autonomia.
- Identificar armadilhas comuns, casos extremos e trade-offs de desempenho e segurança.
- Praticar imediatamente com exercícios acompanhados de soluções.

## Conceitos: do iniciante ao avançado

### Nível iniciante
- Configuração, ambiente e terminologia essencial de **Web Application Security**.
- Blocos básicos: entradas, saídas, estado, estruturas de dados e fluxo de controle.
- Leitura cuidadosa de erros e validação passo a passo.

### Nível intermediário
- Design modular: separação de responsabilidades e reutilização limpa.
- Tratamento de erros, validação, testes e atualizações previsíveis.
- Trabalho com dados reais, configuração e fluxos assíncronos.

### Nível avançado
- Otimização de desempenho, eficiência de recursos e escalabilidade em **Web Application Security**.
- Segurança, observabilidade, manutenção e prontidão para produção.
- Decisões de arquitetura: quando simplificar, compor ou abstrair.

### Módulos e mapa de lições
- **Module 1: SQL Injection (SQLi)**
  - Installation & Setup
  - Understanding SQL Injection Flaws
  - UNION-Based SQL Injection
  - Blind & Time-Based SQL Injection
  - Defending against SQLi: Prepared Statements
- **Module 2: Cross-Site Scripting (XSS) & CSRF**
  - Reflected XSS Vulnerabilities
  - Stored XSS & DOM-Based XSS
  - Preventing XSS: Content Security Policy (CSP) & HTML Escaping
  - Cross-Site Request Forgery (CSRF)
  - Defending against CSRF: Anti-CSRF Tokens & SameSite Cookies
- **Module 3: Advanced Web Exploitation & APIs**
  - Server-Side Request Forgery (SSRF)
  - Broken Object Level Authorization (BOLA / IDOR)
  - Command Injection Vulnerabilities
  - Security Headers (HSTS, X-Frame-Options, CORS)
  - Web Security Capstone: Penetration Audit of Vulnerable App

## Exemplos comentados executáveis
```bash
curl -i http://localhost:3000
```

## Erros comuns e como evitá-los
- **Pular fundamentos:** Copiar trechos em **Web Application Security** sem entender tipos e fluxo gera código frágil.
- **Ignorar erros:** Não tratar entradas inválidas ou nulas causa falhas silenciosas.
- **Abstração prematura:** Complexidade desnecessária prejudica a leitura.
- **Descuidar da segurança:** Confiar em entradas sem validação ou expor chaves é arriscado.
- **Esquecer casos extremos:** Teste sempre dados vazios, limites e volumes grandes.

## Exercícios com soluções

### Exercício 1
Escreva um exemplo mínimo comentado demonstrando o fluxo principal de **Web Application Security**, com validação e saída clara.

<details><summary><strong>Solução 1</strong></summary>

```bash
curl -i http://localhost:3000
```
</details>

### Exercício 2
Refatore uma solução única em **Web Application Security** em duas unidades coesas (lógica e saída) tratando um caso de erro.

<details><summary><strong>Solução 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumo e pontos principais
Você agora possui um guia offline completo para **Web Application Security** (Ethical Hacking): objetivos, conceitos progressivos, exemplos comentados, erros comuns e exercícios resolvidos.
