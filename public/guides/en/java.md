# Java — Complete Standalone Guide

> Self-contained offline reference — no external site required.

## Learning Objectives
- Understand the core architecture, syntax, and mental model of **Java** from first principles.
- Progress systematically from beginner fundamentals to intermediate patterns and advanced production techniques.
- Write, read, debug, and refactor clean, commented code independently without relying on external documentation.
- Recognize common pitfalls, edge cases, and performance or security trade-offs.
- Apply knowledge immediately by completing hands-on exercises and comparing against reference solutions.

## Concepts: Beginner to Advanced

### Beginner Level
- Setup, environment, and core terminology used across **Java**.
- Basic building blocks: inputs, outputs, state, data structures, and control flow.
- Reading error messages carefully and verifying behavior step by step.

### Intermediate Level
- Modular design: separating responsibilities, reusing logic, and keeping interfaces small.
- Error handling, validation, testing habits, and predictable state updates.
- Working with real-world data, configuration, and asynchronous or I/O workflows.

### Advanced Level
- Performance profiling, memory/resource efficiency, and scalability patterns in **Java**.
- Security hardening, observability, maintainability, and production deployment readiness.
- Architectural trade-offs: when to simplify, compose, abstract, or optimize.

### Course Modules & Lesson Map
- **Section 1: Java Basics & Syntax**
  - Installation & Setup
  - Java Data Types & Variables
  - Java Classes, Methods, & OOP
  - Java Collections (List, Set, Map)
  - Java Streams API & Lambdas

## Object-Oriented Programming (OOP) Deep-Dive

- **Classes / Objects / Instances / Constructors / Encapsulation / Inheritance / Polymorphism / Abstraction / Interfaces / Contracts / Composition**
- **Support:** `full (class-based OOP)`
- **Native Differences & Limitations:** Java does not support multiple class inheritance (prevents diamond ambiguity); instead a class can implement multiple `interface` contracts. Primitive types exist alongside objects.

```java
interface Greeter { // Interface
    String greet();
}

abstract class Person { // Abstraction
    private final String name; // Encapsulation
    public Person(String name) { this.name = name; } // Constructor
    public String getName() { return name; }
    public abstract String role();
}

class Student extends Person implements Greeter { // Inheritance
    private final String track;
    public Student(String name, String track) {
        super(name);
        this.track = track;
    }
    @Override public String role() { return "Learner"; } // Polymorphism
    @Override public String greet() { return "Hi, I'm " + getName() + " (" + track + ")"; }
}

class Course { // Composition
    private final Greeter lead;
    public Course(Greeter lead) { this.lead = lead; }
    public void welcome() { System.out.println(lead.greet()); }
}

public class Main {
    public static void main(String[] args) {
        new Course(new Student("Alex", "Java")).welcome();
    }
}
```

## Commented Runnable Examples
```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello Java!");
    }
}
```

## Common Mistakes & How to Avoid Them
- **Skipping fundamentals:** Copying snippets in **Java** without tracing types, state, or execution order leads to brittle code.
- **Missing error handling:** Ignoring invalid inputs, null/empty values, or failed operations causes silent bugs.
- **Over-engineering early:** Adding unnecessary abstractions before requirements demand them hurts readability.
- **Neglecting security & validation:** Trusting raw input or hardcoding secrets creates avoidable vulnerabilities.
- **Not verifying assumptions:** Always test edge cases (empty data, boundary values, large inputs).

## Exercises with Solutions

### Exercise 1
Write a clean, commented minimal example demonstrating the core workflow of **Java**, including input validation and a clear output.

<details><summary><strong>Solution 1</strong></summary>

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello Java!");
    }
}
```
</details>

### Exercise 2
Refactor a naive single-block solution in **Java** into two cohesive units (e.g., data/logic and presentation/output) and handle an error edge case.

<details><summary><strong>Solution 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Summary & Key Takeaways
You now have a self-contained roadmap for **Java** (Main Programming Languages): clear objectives, beginner-to-advanced concepts, commented runnable examples, common pitfalls, and practice exercises with solutions. Revisit the examples and exercises regularly to reinforce mastery offline.
