# Deep Learning & PyTorch — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **Deep Learning & PyTorch** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **Deep Learning & PyTorch**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **Deep Learning & PyTorch**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
- **Module 1: PyTorch Tensors & Autograd**
  - Installation & Setup
  - PyTorch Tensors & GPU CUDA Acceleration
  - Automatic Differentiation (`autograd` & `.backward()`)
  - Building Neural Networks (`nn.Module`)
  - Loss Functions & Optimizers (`Adam`, `SGD`)
- **Module 2: Computer Vision & Convolutional Nets**
  - Convolutional Layers (`nn.Conv2d`, `nn.MaxPool2d`)
  - Data Augmentation with torchvision transforms
  - Transfer Learning with Pretrained Models (ResNet, EfficientNet)
  - Recurrent Neural Networks (RNNs & LSTMs)
  - Attention Mechanism & Self-Attention Architecture
- **Module 3: Transformers & Fine-Tuning LLMs**
  - Transformer Architecture (Encoder-Decoder)
  - Hugging Face Transformers (`AutoModelForCausalLM`)
  - Parameter-Efficient Fine-Tuning (LoRA & QLoRA)
  - Exporting Models for Production (`ONNX`, `TorchScript`)
  - PyTorch Deep Learning Capstone: Vision Transformer & LLM Pipeline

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
import torch
print("PyTorch Version:", torch.__version__, "CUDA:", torch.cuda.is_available())
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **Deep Learning & PyTorch** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **Deep Learning & PyTorch**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```python
import torch
print("PyTorch Version:", torch.__version__, "CUDA:", torch.cuda.is_available())
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **Deep Learning & PyTorch** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **Deep Learning & PyTorch** (AI & Machine Learning): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
