# Python for Data Science — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **Python for Data Science** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **Python for Data Science**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **Python for Data Science**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
- **Module 1: Scientific Computing with NumPy**
  - Installation & Setup
  - NumPy N-Dimensional Arrays (`np.array`)
  - Vectorized Operations & Broadcasting
  - Array Slicing, Reshaping & Indexing
  - Linear Algebra & Statistics in NumPy
- **Module 2: Data Manipulation with Pandas**
  - Pandas Series & DataFrames
  - Data Ingestion & Selection (`read_csv`, `.loc`, `.iloc`)
  - Data Cleaning & Missing Value Handling (`dropna`, `fillna`)
  - Grouping & Aggregations (`groupby`, `pivot_table`)
  - Merging & Joining DataFrames (`merge`, `concat`)
- **Module 3: Visualization & Exploratory Analysis**
  - Data Visualization with Matplotlib
  - Statistical Plots with Seaborn (`sns.heatmap`, `sns.boxplot`)
  - Feature Engineering & One-Hot Encoding
  - Exploratory Data Analysis (EDA) Workflow
  - Data Science Capstone: End-to-End Housing Market Analysis

## Programación Orientada a Objetos (POO) a fondo

- **Clases / Objetos / Instancias / Constructores / Encapsulación / Herencia / Polimorfismo / Abstracción / Interfaces / Contratos / Composición**
- **Support:** `full (multi-paradigm)`
- **Diferencias nativas y limitaciones:** Python has no enforced compile-time `private` access (uses `_protected` / `__name_mangling` conventions) and no native `interface` keyword (uses `abc.ABC` or `typing.Protocol`). Supports multiple inheritance (resolved via C3 MRO).

```python
from abc import ABC, abstractmethod

# Interface / Abstraction via ABC
class Greeter(ABC):
    @abstractmethod
    def greet(self) -> str:
        pass

# Encapsulation via private attribute convention + property
class Person:
    def __init__(self, name: str):  # Constructor
        self._name = name

    @property
    def name(self) -> str:
        return self._name

# Inheritance + Polymorphism
class Student(Person, Greeter):
    def __init__(self, name: str, track: str):
        super().__init__(name)
        self.track = track

    def greet(self) -> str:
        return f"Hi, I'm {self.name} studying {self.track}!"

# Composition: Course has-a Instructor/Student
class Course:
    def __init__(self, title: str, greeter: Greeter):
        self.title = title
        self.greeter = greeter

    def intro(self) -> str:
        return f"[{self.title}] {self.greeter.greet()}"

student = Student("Alex", "Python")  # Object / Instance
print(Course("Python 101", student).intro())
```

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
import numpy as np
print("NumPy Version:", np.__version__)
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **Python for Data Science** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **Python for Data Science**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```python
import numpy as np
print("NumPy Version:", np.__version__)
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **Python for Data Science** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **Python for Data Science** (AI & Machine Learning): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
