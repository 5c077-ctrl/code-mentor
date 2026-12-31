# Serverless Architecture — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **Serverless Architecture** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **Serverless Architecture**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **Serverless Architecture**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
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

## Ejemplos comentados ejecutables
```yaml
service: my-service
provider:
  name: aws
  runtime: nodejs18.x
functions:
  hello:
    handler: handler.hello
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **Serverless Architecture** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **Serverless Architecture**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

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

### Ejercicio 2
Refactoriza un bloque monolítico en **Serverless Architecture** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **Serverless Architecture** (Cloud Computing): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
