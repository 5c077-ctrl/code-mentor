# Swift — Complete Standalone Guide

> Self-contained offline reference — no external site required.

## Learning Objectives
- Understand the core architecture, syntax, and mental model of **Swift** from first principles.
- Progress systematically from beginner fundamentals to intermediate patterns and advanced production techniques.
- Write, read, debug, and refactor clean, commented code independently without relying on external documentation.
- Recognize common pitfalls, edge cases, and performance or security trade-offs.
- Apply knowledge immediately by completing hands-on exercises and comparing against reference solutions.

## Concepts: Beginner to Advanced

### Beginner Level
- Setup, environment, and core terminology used across **Swift**.
- Basic building blocks: inputs, outputs, state, data structures, and control flow.
- Reading error messages carefully and verifying behavior step by step.

### Intermediate Level
- Modular design: separating responsibilities, reusing logic, and keeping interfaces small.
- Error handling, validation, testing habits, and predictable state updates.
- Working with real-world data, configuration, and asynchronous or I/O workflows.

### Advanced Level
- Performance profiling, memory/resource efficiency, and scalability patterns in **Swift**.
- Security hardening, observability, maintainability, and production deployment readiness.
- Architectural trade-offs: when to simplify, compose, abstract, or optimize.

### Course Modules & Lesson Map
- **Section 1: Swift Core**
  - Installation & Setup
  - Swift Optionals & Protocols

## Object-Oriented Programming (OOP) Deep-Dive

- **Classes / Objects / Instances / Constructors / Encapsulation / Inheritance / Polymorphism / Abstraction / Interfaces / Contracts / Composition**
- **Support:** `protocol-oriented + class OOP`
- **Native Differences & Limitations:** Swift favors value types (`struct`) and `protocol` extensions (Protocol-Oriented Programming) over deep class inheritance. Single inheritance applies only to `class` types, while both `struct` and `class` conform to protocols.

```swift
protocol Greeter { func greet() -> String } // Interface

class Person {
    private let name: String // Encapsulation
    init(name: String) { self.name = name } // Constructor
    func getName() -> String { name }
}

class Student: Person, Greeter { // Inheritance + Protocol
    private let track: String
    init(name: String, track: String) {
        self.track = track
        super.init(name: name)
    }
    func greet() -> String { "Hi, I'm \(getName()) (\(track))" }
}

struct Course { let lead: Greeter } // Composition
print(Course(lead: Student(name: "Alex", track: "Swift")).lead.greet())
```

## Commented Runnable Examples
```swift
print("Hello Swift!")
```

## Common Mistakes & How to Avoid Them
- **Skipping fundamentals:** Copying snippets in **Swift** without tracing types, state, or execution order leads to brittle code.
- **Missing error handling:** Ignoring invalid inputs, null/empty values, or failed operations causes silent bugs.
- **Over-engineering early:** Adding unnecessary abstractions before requirements demand them hurts readability.
- **Neglecting security & validation:** Trusting raw input or hardcoding secrets creates avoidable vulnerabilities.
- **Not verifying assumptions:** Always test edge cases (empty data, boundary values, large inputs).

## Exercises with Solutions

### Exercise 1
Write a clean, commented minimal example demonstrating the core workflow of **Swift**, including input validation and a clear output.

<details><summary><strong>Solution 1</strong></summary>

```swift
print("Hello Swift!")
```
</details>

### Exercise 2
Refactor a naive single-block solution in **Swift** into two cohesive units (e.g., data/logic and presentation/output) and handle an error edge case.

<details><summary><strong>Solution 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Summary & Key Takeaways
You now have a self-contained roadmap for **Swift** (Main Programming Languages): clear objectives, beginner-to-advanced concepts, commented runnable examples, common pitfalls, and practice exercises with solutions. Revisit the examples and exercises regularly to reinforce mastery offline.
