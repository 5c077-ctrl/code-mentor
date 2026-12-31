# MongoDB — Guía completa independiente

> Referencia offline autónoma — no requiere sitios externos.

## Objetivos de aprendizaje
- Comprender la arquitectura, sintaxis y modelo mental de **MongoDB** desde cero.
- Avanzar sistemáticamente desde lo básico hasta patrones intermedios y avanzados.
- Escribir, leer, depurar y refactorizar código limpio y comentado de forma independiente.
- Detectar errores frecuentes, casos límite y compromisos de rendimiento y seguridad.
- Practicar de inmediato con ejercicios guiados y sus soluciones.

## Conceptos: de principiante a avanzado

### Nivel principiante
- Configuración, entorno y terminología fundamental de **MongoDB**.
- Bloques básicos: entradas, salidas, estado, estructuras de datos y flujo de control.
- Lectura clara de errores y verificación paso a paso.

### Nivel intermedio
- Diseño modular: separación de responsabilidades y reutilización limpia.
- Manejo de errores, validación, pruebas y actualizaciones predecibles.
- Trabajo con datos reales, configuración y flujos asíncronos.

### Nivel avanzado
- Optimización de rendimiento, eficiencia de recursos y escalabilidad en **MongoDB**.
- Seguridad, observabilidad, mantenibilidad y preparación para producción.
- Decisiones arquitectónicas: cuándo simplificar, componer o abstraer.

### Módulos y mapa de lecciones
- **Section 1: Fundamentals & CRUD Operations**
  - Installation & Setup
  - 01 Introduction to NoSQL & BSON Documents
  - 02 Installing MongoDB & mongosh CLI
  - 03 Databases, Collections, & Documents
  - 04 Inserting Documents (`insertOne`, `insertMany`)
  - 05 Querying Documents (`find`, `findOne`)
  - 06 Query Operators (`$eq`, `$gt`, `$lt`, `$in`)
  - 07 Logical Operators (`$and`, `$or`, `$not`, `$nor`)
  - 08 Element Operators (`$exists`, `$type`)
  - 09 Updating Documents (`updateOne`, `updateMany`)
  - 10 Array Update Operators (`$push`, `$pull`, `$addToSet`)
  - 11 Deleting Documents (`deleteOne`, `deleteMany`)
  - 12 Cursor Methods (`limit`, `skip`, `sort`)
- **Section 2: Aggregation Pipeline & Data Modeling**
  - 13 Intro to Aggregation Pipeline
  - 14 `$match` & `$project` Stages
  - 15 `$group` Stage & Accumulators
  - 16 `$sort`, `$limit`, & `$skip` Stages
  - 17 `$unwind` Array Stage
  - 18 `$lookup` Relational Joins
  - 19 `$facet` Multi-Pipeline Aggregations
  - 20 Data Modeling: Embedding vs Referencing
  - 21 One-to-Many & Many-to-Many Relationships
  - 22 Schema Validation & JSON Schema Rules
  - 23 MongoDB Transactions & ACID Multi-Document Sessions
  - 24 Time Series Collections
  - 25 Geospatial Queries (`2dsphere` & `$near`)
- **Section 3: Indexes, Performance, & Administration**
  - 26 Index Types: Single Field, Compound, & Multikey
  - 27 Index Properties: Unique, Partial, & TTL
  - 28 Query Optimization & `explain()` Execution Plans
  - 29 Atlas Search & Full-Text Search
  - 30 Replication & Replica Sets Architecture
  - 31 Sharding Architecture & Cluster Scaling
  - 32 MongoDB Security: Auth, RBAC, & Encryption
  - 33 Backup, Restore, & Disaster Recovery (`mongodump` / `mongorestore`)
  - 34 Mongoose ODM for Node.js
  - 35 PyMongo & Motor for Async Python
  - 36 Change Streams & Real-Time Event Listening
  - 37 In-Memory Caching & Performance Tuning
  - 38 Building a Production REST API with MongoDB
  - 39 Capstone: Full-Stack App & MongoDB Master Certificate

## Ejemplos comentados ejecutables
```javascript
console.log("MongoDB Connection Initialized");
```

## Errores comunes y cómo evitarlos
- **Saltarse los fundamentos:** Copiar código en **MongoDB** sin entender tipos ni flujo causa errores difíciles.
- **Omitir errores:** Ignorar entradas inválidas o vacías genera fallos silenciosos.
- **Sobreingeniería temprana:** Abstraer antes de tiempo complica el mantenimiento.
- **Descuidar la seguridad:** Confiar en entradas sin validar o exponer secretos es peligroso.
- **No probar casos límite:** Comprueba siempre colecciones vacías, límites y entradas grandes.

## Ejercicios con soluciones

### Ejercicio 1
Escribe un ejemplo mínimo comentado del flujo principal de **MongoDB**, validando la entrada y mostrando una salida clara.

<details><summary><strong>Solución 1</strong></summary>

```javascript
console.log("MongoDB Connection Initialized");
```
</details>

### Ejercicio 2
Refactoriza un bloque monolítico en **MongoDB** en dos módulos cohesivos (lógica y salida) manejando un error.

<details><summary><strong>Solución 2</strong></summary>

- Separate core **logic/data** from **output/IO**.
- Validate inputs early and return clear error messages on invalid state.
- Test both the happy path and at least one failure/edge case.
</details>

## Resumen y puntos clave
Ahora cuentas con una guía autónoma para **MongoDB** (Databases): objetivos, conceptos progresivos, ejemplos comentados, errores comunes y ejercicios con solución para estudiar sin conexión.
