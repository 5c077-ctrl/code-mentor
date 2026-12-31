# Cybersecurity Foundations — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **Cybersecurity Foundations** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **Cybersecurity Foundations**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **Cybersecurity Foundations**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
- **Module 1: CIA Triad & Threat Modeling**
  - Installation & Setup
  - The CIA Triad (Confidentiality, Integrity, Availability)
  - Threat Modeling & STRIDE Framework
  - Symmetric vs Asymmetric Encryption (AES & RSA)
  - Cryptographic Hashes & Salted Password Storage
- **Module 2: Network Security & Protocols**
  - OSI Model & TCP/IP Protocol Stack
  - TLS/SSL Handshake & Public Key Infrastructure (PKI)
  - Common Ports & Protocols (22 SSH, 80 HTTP, 443 HTTPS, 3306 MySQL)
  - Firewalls & Intrusion Detection Systems (IDS/IPS)
  - Multi-Factor Authentication (MFA) & OAuth 2.0
- **Module 3: OS Hardening & Security Audits**
  - Linux Security Hardening (`chmod`, `sudoers`, SSH config)
  - Vulnerability Scanning with OpenVAS / Nessus
  - Security Logging & SIEM Centralization (ELK Stack)
  - Zero Trust Architecture Principles
  - Cybersecurity Foundations Capstone Audit

## Ejemplos comentados ejecutables
```bash
openssl rand -hex 16
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **Cybersecurity Foundations** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **Cybersecurity Foundations**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```bash
openssl rand -hex 16
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **Cybersecurity Foundations** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **Cybersecurity Foundations** (Ethical Hacking): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
