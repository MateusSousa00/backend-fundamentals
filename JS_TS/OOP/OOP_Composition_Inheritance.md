# Composition vs Inheritance (Object Relations)

## 1. What Are Object Relations?
Before diving deep: objects in OOP relate to each other in different ways.

Two of the most common — and most confused — are:

- **Inheritance** (“is-a” relationship)
- **Composition** (“has-a” relationship)

Understanding when to use each leads to cleaner and more flexible designs.

---

# 2. Inheritance (IS-A)

**Definition (short):**
A class derives from another class and receives its behavior. It specializes or extends an existing abstraction.

**Example:**

```ts
class Airplane {
  constructor(
    public speed: number,
    public altitude: number
  ) {}

  fly() {
    return `Flying at ${this.altitude} ft and ${this.speed} knots.`;
  }
}

class Jet extends Airplane {
  afterburner() {
    return "Afterburner ON!";
  }
}

const f16 = new Jet(550, 15000);
console.log(f16.fly());
console.log(f16.afterburner());
```
**Pros**
- Reuse fields and methods.
- Good for representing clear hierarchies.

**Cons**
- Tight coupling.
- Changes in the parent affect all children.
- Deep hierarchies become rigid and hard to maintain.

**Use when:**
Class B **truly is a specialized form** of class A.

---

# 3. Composition (HAS-A)

**Definition (short):**
Builds behavior by combining objects instead of extending classes.

**Example:**

```ts
class Airplane {
  constructor(
    public speed: number,
    public altitude: number
  ) {}

  fly() {
    return `Flying at ${this.altitude} ft and ${this.speed} knots.`;
  }
}

class NavigationSystem {
  calculateRoute() {
    return "Route calculated!";
  }
}

class Pilot {
  constructor(
    private name: string,
    private airplane: Airplane,
    private navigation: NavigationSystem
  ) {}

  flyAirplane() {
    return `${this.name} says: ${this.airplane.fly()}`;
  }

  navigate() {
    return this.navigation.calculateRoute();
  }
}
```
**Pros**
- Extremely flexible.
- Classes stay small and focused.
- Easy to test and replace components.
- Encourages loose coupling.

**Cons**
- Can require more constructor wiring.

**Use when:**
“If class B **has** class A” or “class B **uses** class A’s behavior”.

---

# 4. When to Use Which?

The famous rule:

> **Favor composition over inheritance.**

### Why?
Because composition:
- avoids deep inheritance hierarchies
- isolates changes
- allows runtime flexibility
- improves testability
- keeps responsibilities clear

Inheritance is still valid — but only when the relationship is *naturally* “is-a”.

---

# 5. Real-World Comparison Table

| Scenario | Relationship | Use |
|---------|--------------|-----|
| A Car **is a** Vehicle | Inheritance | `class Car extends Vehicle` |
| A Car **has an** Engine | Composition | `class Car { constructor(engine: Engine) }` |
| A Player **uses a** Weapon | Composition | Pass weapon instance |
| A GoldenRetriever **is a** Dog | Inheritance | Natural hierarchy |
| A Duck **has** Wings | Composition | Prefer over forced inheritance |

---

# 6. Short Rule of Thumb

### Use **inheritance** when:
- You need polymorphism through method overriding.
- The classes fit a clear taxonomy.

### Use **composition** when:
- One object depends on another's behavior.
- You want flexible, swappable components.
- You want to avoid rigid hierarchies.

---

# 7. Quick Summary
- **Inheritance:** share “what you are”.
- **Composition:** use “what you have” or “what you do”.
