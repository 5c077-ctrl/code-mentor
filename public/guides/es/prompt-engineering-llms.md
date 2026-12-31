# Prompt Engineering & LLMs — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **Prompt Engineering & LLMs** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **Prompt Engineering & LLMs**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **Prompt Engineering & LLMs**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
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

## Notas completas de IA y Machine Learning

### 1. Fundamentos de Machine Learning
- **Paradigmas:** Aprendizaje supervisado (clasificación, regresión), no supervisado (clustering) y por refuerzo (agente, recompensa).
- **Flujo:** Datos → limpieza y características → train/val/test → entrenamiento → métricas (precisión, recall, F1, RMSE) → monitoreo.
- **Generalización:** Controlar el **sobreajuste** (regularización, dropout, validación cruzada) y el **subajuste**.

### 2. Redes neuronales y Deep Learning
- **Bases:** Neuronas con activaciones `ReLU`, `GELU`, `Sigmoid`, `Softmax`.
- **Entrenamiento:** Propagación hacia adelante → pérdida → **retropropagación** → optimizadores (`SGD`, `AdamW`).
- **Arquitecturas:** MLP, CNN, RNN/LSTM y **Transformers** (autoatención).

### 3. Grandes modelos de lenguaje (LLM)
- **Funcionamiento:** Tokenización → **embeddings** → Transformers prediciendo el siguiente token.
- **Ciclo:** Preentrenamiento → fine-tuning supervisado → alineación (RLHF / DPO).
- **Control:** `temperature`, `top_p`, prompt de sistema y **ventana de contexto**; vigilar **alucinaciones**.

### 4. Ingeniería de prompts
- **Técnicas:** **Zero-shot**, **few-shot**, **Chain-of-Thought** y **salidas estructuradas** (JSON).
- **Evaluación:** Dividir tareas, definir restricciones claras y medir resultados en casos de prueba.

### 5. Generación aumentada por recuperación (RAG)
- **Flujo:** **Chunking** → **embeddings** → base vectorial (+ BM25 híbrido) → recuperación top-k → respuesta con **citas**.
- **Riesgos:** Fragmentación deficiente, pérdida de contexto e inyección de prompts en documentos externos.

### 6. Ética de la IA, seguridad y uso responsable
- **Sesgos y equidad**, **privacidad (PII)**, **transparencia**, **propiedad intelectual**, **impacto ambiental** y **supervisión humana**.

## Ejemplos comentados ejecutables
```python
import os
print("API Key Configured:", bool(os.getenv("ANTHROPIC_API_KEY")))
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **Prompt Engineering & LLMs** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **Prompt Engineering & LLMs**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```python
import os
print("API Key Configured:", bool(os.getenv("ANTHROPIC_API_KEY")))
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **Prompt Engineering & LLMs** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **Prompt Engineering & LLMs** (AI & Machine Learning): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
