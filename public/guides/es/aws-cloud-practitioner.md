# AWS Cloud Practitioner — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **AWS Cloud Practitioner** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **AWS Cloud Practitioner**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **AWS Cloud Practitioner**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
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

## Ejemplos comentados ejecutables
```bash
aws sts get-caller-identity
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **AWS Cloud Practitioner** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **AWS Cloud Practitioner**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```bash
aws sts get-caller-identity
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **AWS Cloud Practitioner** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **AWS Cloud Practitioner** (Cloud Computing): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
