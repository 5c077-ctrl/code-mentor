# Kubernetes Orchestration — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **Kubernetes Orchestration** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **Kubernetes Orchestration**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **Kubernetes Orchestration**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
- **Module 1: K8s Architecture & Pod Deployment**
  - Installation & Setup
  - Control Plane vs Worker Nodes Architecture
  - Deploying Pods (`kubectl run`, YAML manifests)
  - Deployments & ReplicaSets (`kubectl apply`)
  - Rolling Updates & Rollbacks (`kubectl rollout`)
- **Module 2: Networking, Services & Config Management**
  - Kubernetes Services (ClusterIP, NodePort, LoadBalancer)
  - Ingress Controllers & Path Routing
  - ConfigMaps & Secrets Management
  - Persistent Volumes (PV, PVC, StorageClass)
  - Helm Package Manager for Kubernetes
- **Module 3: Production Operations & Observability**
  - Namespaces & Resource Quotas
  - Liveness, Readiness & Startup Probes
  - Horizontal Pod Autoscaler (HPA)
  - Cluster Troubleshooting & `kubectl exec`, `logs`, `describe`
  - Kubernetes Capstone: High-Availability EKS/GKE Cluster

## Ejemplos comentados ejecutables
```bash
kubectl cluster-info
kubectl get nodes
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **Kubernetes Orchestration** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **Kubernetes Orchestration**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```bash
kubectl cluster-info
kubectl get nodes
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **Kubernetes Orchestration** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **Kubernetes Orchestration** (Cloud Computing): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
