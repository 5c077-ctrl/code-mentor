# Web Application Security — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **Web Application Security** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **Web Application Security**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **Web Application Security**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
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

## Ejemplos comentados ejecutables
```bash
curl -i http://localhost:3000
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **Web Application Security** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **Web Application Security**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```bash
curl -i http://localhost:3000
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **Web Application Security** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **Web Application Security** (Ethical Hacking): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
