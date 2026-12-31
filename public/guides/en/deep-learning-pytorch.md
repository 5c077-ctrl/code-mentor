# Deep Learning & PyTorch — Complete Standalone Guide

> Self-contained offline reference — no external site required.

## Learning Objectives
- Understand the core architecture, syntax, and mental model of **Deep Learning & PyTorch** from first principles.
- Progress systematically from beginner fundamentals to intermediate patterns and advanced production techniques.
- Write, read, debug, and refactor clean, commented code independently without relying on external documentation.
- Recognize common pitfalls, edge cases, and performance or security trade-offs.
- Apply knowledge immediately by completing hands-on exercises and comparing against reference solutions.

## Concepts: Beginner to Advanced

### Beginner Level
- Setup, environment, and core terminology used across **Deep Learning & PyTorch**.
- Basic building blocks: inputs, outputs, state, data structures, and control flow.
- Reading error messages carefully and verifying behavior step by step.

### Intermediate Level
- Modular design: separating responsibilities, reusing logic, and keeping interfaces small.
- Error handling, validation, testing habits, and predictable state updates.
- Working with real-world data, configuration, and asynchronous or I/O workflows.

### Advanced Level
- Performance profiling, memory/resource efficiency, and scalability patterns in **Deep Learning & PyTorch**.
- Security hardening, observability, maintainability, and production deployment readiness.
- Architectural trade-offs: when to simplify, compose, abstract, or optimize.

### Course Modules & Lesson Map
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

## Object-Oriented Programming (OOP) Deep-Dive

- **Classes / Objects / Instances / Constructors / Encapsulation / Inheritance / Polymorphism / Abstraction / Interfaces / Contracts / Composition**
- **Support:** `full (multi-paradigm)`
- **Native Differences & Limitations:** Python has no enforced compile-time `private` access (uses `_protected` / `__name_mangling` conventions) and no native `interface` keyword (uses `abc.ABC` or `typing.Protocol`). Supports multiple inheritance (resolved via C3 MRO).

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

## AI & Machine Learning Complete Notes

### 1. Machine Learning Basics
- **Paradigms:** Supervised learning (labeled data: classification & regression), Unsupervised learning (clustering, dimensionality reduction), Reinforcement Learning (agent, state, action, reward).
- **Workflow:** Data collection → cleaning & feature engineering → train/validation/test split → model selection → training → evaluation (accuracy, precision, recall, F1, RMSE) → deployment & monitoring.
- **Generalization:** Prevent **overfitting** (high variance) with regularization (L1/L2, dropout), cross-validation, more data, or simpler models. Avoid **underfitting** (high bias) with richer features or greater capacity.

### 2. Neural Networks & Deep Learning
- **Building blocks:** Neurons compute weighted sums + bias followed by non-linear activations (`ReLU`, `GELU`, `Sigmoid`, `Softmax`).
- **Training:** Forward pass computes predictions and loss (Cross-Entropy / MSE); **backpropagation** applies the chain rule to compute gradients; optimizers (`SGD`, `AdamW`) update weights.
- **Architectures:** MLPs (tabular), CNNs (images/spatial), RNNs/LSTMs (legacy sequences), **Transformers** (self-attention for text, code, and multimodal tasks).

### 3. Large Language Models (LLMs)
- **How LLMs work:** Text is split into **tokens**, mapped to vector **embeddings**, passed through stacked Transformer attention layers trained on next-token prediction.
- **Lifecycle:** Pretraining (broad knowledge) → Supervised Fine-Tuning (instruction following) → Alignment (RLHF / DPO).
- **Runtime controls:** `temperature`, `top_p`, system prompt, and **context window** limit. Remember: LLMs predict probable tokens and can **hallucinate** facts.

### 4. Prompt Engineering
- **Core techniques:** Clear role/goal (system prompt), **Zero-shot** (direct task), **Few-shot** (input/output examples), **Chain-of-Thought** (step-by-step reasoning), and **Structured Output** (JSON schema constraints).
- **Reliability:** Break complex tasks into smaller steps, specify constraints/format/tone, provide relevant context, and evaluate prompts systematically on test cases.

### 5. Retrieval-Augmented Generation (RAG)
- **Architecture:** Document ingestion → **chunking** (size + overlap) → **embedding model** → **vector database** (plus optional BM25 keyword search for hybrid retrieval) → top-k relevant chunks injected into the prompt → grounded answer with **citations**.
- **Failure modes:** Poor chunking cuts key facts; weak retrieval misses context; prompt injection inside retrieved text; always verify citations and evaluate faithfulness vs relevance.

### 6. AI Ethics, Safety & Responsible Use
- **Bias & Fairness:** Audit datasets and outputs for demographic, cultural, or historical bias.
- **Privacy & Security:** Never send PII or secrets to third-party APIs; defend against prompt injection and data leakage.
- **Transparency & Oversight:** Disclose AI-generated content, cite sources, keep humans in the loop for high-stakes decisions, and consider intellectual property and energy/environmental cost.

## Commented Runnable Examples
```python
import torch
print("PyTorch Version:", torch.__version__, "CUDA:", torch.cuda.is_available())
```

## Common Mistakes & How to Avoid Them
- **Skipping fundamentals:** Copying snippets in **Deep Learning & PyTorch** without tracing types, state, or execution order leads to brittle code.
- **Missing error handling:** Ignoring invalid inputs, null/empty values, or failed operations causes silent bugs.
- **Over-engineering early:** Adding unnecessary abstractions before requirements demand them hurts readability.
- **Neglecting security & validation:** Trusting raw input or hardcoding secrets creates avoidable vulnerabilities.
- **Not verifying assumptions:** Always test edge cases (empty data, boundary values, large inputs).

## Exercises with Solutions

### Exercise 1
Write a clean, commented minimal example demonstrating the core workflow of **Deep Learning & PyTorch**, including input validation and a clear output.

<details><summary><strong>Solution 1</strong></summary>

```python
import torch
print("PyTorch Version:", torch.__version__, "CUDA:", torch.cuda.is_available())
```
</details>

### Exercise 2
Refactor a naive single-block solution in **Deep Learning & PyTorch** into two cohesive units (e.g., data/logic and presentation/output) and handle an error edge case.

<details><summary><strong>Solution 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Summary & Key Takeaways
You now have a self-contained roadmap for **Deep Learning & PyTorch** (AI & Machine Learning): clear objectives, beginner-to-advanced concepts, commented runnable examples, common pitfalls, and practice exercises with solutions. Revisit the examples and exercises regularly to reinforce mastery offline.
