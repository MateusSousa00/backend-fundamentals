# OOP

This section we'll do a brief summary of OOP, for reference I'm using [Dive Into Design Patterns](https://refactoring.guru/design-patterns/book) for this study.

## Pillars

In a brief summary the OOP Pillars are 4, Abstraction, Polymorphism, Encapsulation, Inheritance. Sometimes we usually misunderstood these 4 with Object Relations that are Dependency, Association, Agregation and Composition. We will talk about it later but let start with Abstraction.

### Abstraction

Abstraction is about representing something from the real world in a simplified way, keeping only the details that matter for a specific context and hiding everything else.

In software, we rarely need all information about an object. Instead, we create a model that exposes only what is relevant for the part of the system we’re working on. This helps reduce complexity, improves readability, and avoids leaking unnecessary details.

Think of an **Airplane.**</br>
Depending on who you are, the level of detail you care about changes:

A **pilot** needs access to things like:
- speed
- altitude
- angle
- actions like fly()

A **passenger**, on the other hand, doesn’t care about any of that.</br>
They only need:
- the list of seats
- the ability to reserveSeat(seat)

In code, abstraction allows us to expose different “views” or “interfaces” of the same concept depending on what the user of that concept needs.
```ts
class Airplane {
  constructor(
    private speed: number,
    private altitude: number,
    private angle: number,
    private seats: number[]
  ) {}

  fly() {
    console.log(`Flying at ${this.speed} km/h and ${this.altitude} ft`);
  }

  reserveSeat(seat: number) {
    if (!this.seats.includes(seat)) {
      throw new Error("Seat not available");
    }
    console.log(`Seat ${seat} reserved`);
  }
}

// Then we have the Pilot using this class inside of his constructor
class Pilot {
  constructor(private airplane: Airplane) {}

  startFlight(){
    this.airplane.fly()
  }
}

// Same for the Passenger
class Passenger {
  constructor(private airplane: Airplane) {}

  chooseSeat(seat: number) {
    this.airplane.reserveSeat(seat);
  }
}
```

### Encapsulation

Encapsulation is the OOP pillar responsible for **protecting the internal state of an object** and exposing only what’s necessary through a controlled public interface.

While **Abstraction** is about _choosing what matters_, **Encapsulation** is about _controlling access_ to those details.<br>
In other words:

- **Abstraction** says: “Here’s the simplified model you can use.”
- **Encapsulation** says: “But you can only touch it in the safe ways I allow.”

Encapsulation prevents external code from directly manipulating an object's data in dangerous or inconsistent ways. It ensures that all interactions happen through methods the class author designed intentionally.

#### Why Encapsulation Exists?

Real-world objects control how we interact with them:
- You can turn the steering wheel of a car, but you cannot directly bend the axle.
- You can open a refrigerator door, but not manually command the compressor.

Software objects should behave similarly:
- Let users perform valid, meaningful actions.
- Hide all internal mechanisms that shouldn't be exposed.

This leads to more stable, predictable, maintainable systems.

So, lets get back to our `Airplane`, you noticed that we had lots of private parameters right?

```ts
private speed: number,
private altitude: number,
private angle: number,
private seats: number[]
```
This represents properties that shouldn't be modified freely by external code. A `Passenger` shouldn't be able to ajust the altitude and a `Pilot` shouldn't directly overwrite internal values, they must follow the appropriate behavior of the `Airplane`.

How to achieve this? Marking those properties as **private** and exposing only controlled operations and _getters_

```ts
class Airplane {
  constructor(
    private speed: number,
    private altitude: number,
    private angle: number,
    private seats: number[]
  ) {}

  // ----- Controlled Read Access -----
  getSpeed() {
    return this.speed;
  }

  getAltitude() {
    return this.altitude;
  }

  getAngle() {
    return this.angle;
  }

  // ----- Encapsulated Behavior -----
  fly() {
    console.log(
      `Flying at ${this.speed} km/h, ${this.altitude} ft, angle ${this.angle}°`
    );
  }

  reserveSeat(seat: number) {
    if (!this.seats.includes(seat)) {
      throw new Error("Seat not available");
    }
    console.log(`Seat ${seat} reserved`);
  }
}
```
Since the state is private:
- No external object can change `speed`, `angle`, or `altitude` directly.
- If we change how flying works internally, **no other code breaks**.
- The only way to interact with internal data is throught public methods we intentionally expose.

So how our classes `Pilot` and `Passenger` would look like now?
```ts
// The Pilot needs to see the flight information but cannot modify it directly
class Pilot {
  constructor(private airplane: Airplane) {}

  startFlight() {
    console.log("Speed:", this.airplane.getSpeed());
    console.log("Altitude:", this.airplane.getAltitude());
    console.log("Angle:", this.airplane.getAngle());

    this.airplane.fly(); // safe, encapsulated operation
  }
}

// Passengers have no access to speed/altitude/angle - not even read
class Passenger {
  constructor(private airplane: Airplane) {}

  chooseSeat(seat: number) {
    this.airplane.reserveSeat(seat);
  }
}
```
### Concluding, Why Encapsulation matters?
- Prevents invalid states:
  - External code cannot force the Airplane into an inconsistent or unsafe condition
- Improves maintainability
  - If the internal implementation changes, the public interface remains stable.
- Promotes clear boundaries
  - Each class controls its own logic, reducing accidental couplings.
- Supports clear abstraction layers
  - Different users (Pilot, Passenger, Autopilot, Reservation System) only access what’s relevant to them.
- Enforces security and correctness
  - Code becomes harder to misuse.

#### Encapsulation + Abstraction
Its clear both definitions right now, correct?
- **Abstraction**: "A Pilot sees different details of an airplane than a Passenger."
- **Encapsulation**: "Neither Pilot nor Passenger can modify the airplane's internals directly."

One chooses "what is shown" and the other controls "how it can be accessed."

### Inheritance

Inheritance is a mecanism that allows a class to **reuse**, **extend**, or **specialize** the behavior of another class.

Often described as an "is-a" relationship:
- A Dog **is an** Animal
- A Square **is a** Shape
- A CommercialAirplane **is an** Airplane

Got the idea right? You define a **base class** (also called _parent, superclass_), and then create **derived classes** (also called _children, subclasses_) that inherit its properties and methods.

This avoids repetition, centralizes shared logic, and allows you to model hierarchies.

**⚠️ Important note**

While inheritance is powerful, _Dive Into Design Patterns_ correctly stresses that it can become overused and introduce rigid coupling between classes. Modern design often prefers **composition** over inheritance.
But inheritance still has its place when dealing with natural hierarchies or shared core behavior.

#### Why Inheritance Exists

Inheritance allows you to:
- Share common logic across multiple related classes
- Add or override functionality in specific subclasses
- Reuse code without duplicating it
- Represent natural hierarchies found in the real world

A key part:
The base class defines something general and common, while subclasses become specific and specialized versions.

#### Back to our Airplane example...

```ts
// Starting with a generic Airplane...
class Airplane {
  constructor(
    protected speed: number,
    protected altitude: number,
    protected angle: number
  ) {}

  fly() {
    console.log(
      `Flying at ${this.speed} km/h at ${this.altitude} ft, angle ${this.angle}°`
    );
  }
}
```
> Notice that we are using **protected** instead of **private**, because subclasses must be allowed to _access but not expose these fields_

> TO FIX:
> - **private** => only the class itself can see it
> - **protected** => the class and its children can see it
> - **public** => everyone sees it

Ok, now that we have all this information, lets create a Specialized Airplane.

This Class `CommercialAirplane` will carry passengers and have seats:
- Inherits the flying behavior from `Airplane`
- Adds seat management (specialized behavior)

```ts
class CommercialAirplane extends Airplane {
  constructor(
    speed: number,
    altitude: number,
    angle: number,
    private seats: number[]
  ) {
    super(speed, altitude, angle); // call parent constructor
  }

  reserveSeat(seat: number) {
    if (!this.seats.includes(seat)) {
      throw new Error("Seat not available");
    }
    console.log(`Seat ${seat} reserved on Commercial Airplane`);
  }
}
```
What happened here?
- `CommercialAirplane` inherits the entire “fly” behavior from Airplane
- It **adds new capabilities** (seat reservation)
- It doesn’t have to rewrite speed/altitude logic
___

Subclasses can also **override** inherited methods to specialize behavior.

For example, a `MilitaryAirplane` might fly differently:
```ts
class MilitaryAirplane extends Airplane {
  fly() {
    console.log(
      `Military airplane flying stealth at ${this.speed} km/h at ${this.altitude} ft`
    );
  }

  fireMissile() {
    console.log("Missile launched!");
  }
}
```
- The inherited `fly()` method is replaced with a specialized one.
- Extra capabilities can be added.
___

Now lets see how these classes looks:
```ts
const commercial = new CommercialAirplane(850, 35000, 4, [1, 2, 3, 4]);
commercial.fly();            // inherited
commercial.reserveSeat(2);   // specialized

const fighter = new MilitaryAirplane(1500, 50000, 10);
fighter.fly();               // overridden
fighter.fireMissile();       // specialized
```
- Both airplanes can fly
- Each type extends the base concept with its own features

### When to Use (and Not Use) Inheritance

Use inheritance when:
- There is a clear “is-a” relationship
- Behavior or state is genuinely shared
- The hierarchy is stable and unlikely to change
- You want polymorphism (next topic)

Avoid inheritance when:
- You're only trying to reuse code
- You’re forcing a relationship that doesn’t exist in the real world
- Behavior changes too much between subclasses
- A class ends up inheriting things it doesn’t really need
- Composition would be cleaner (e.g. “has-a” relationships)

Remember:
> "Favor composition over inheritance" (as highlighted in the book).

Inheritance is not bad — it’s just often misused.

### Conclusion: Inheritance + Abstraction + Encapsulation Together

Inheritance works with the other pillars:
- **Abstraction** gives you the base conceptual model (Airplane)
- **Encapsulation** protects its internal state
- **Inheritance** lets you extend or refine that model (CommercialAirplane, MilitaryAirplane)

This forms the backbone of classic OOP design.


### Polymorphism

Polymorphism (from “many forms”) is the OOP pillar that allows different classes to be treated through a **common interface**, while each class provides its **own implementation** of the behavior.

In simple terms:

> Polymorphism lets you call the same method on different objects,
and each object decides how it should behave.

This allows your code to be **flexible, extensible**, and **open for new types** without changing existing logic — a concept that ties closely to the Open/Closed Principle.

#### Why Polymorphism Exists?

It solves a common problem:
- You want to work with a group of objects that share some behavior
- But each object should perform that behavior differently

Instead of giant `if/else` or `switch` statements checking types,
you rely on a **shared contract**.

Miss the idea of flying on our Airplane?

```ts
//A generic Airplane defines a fly() method:
class Airplane {
  fly() {
    console.log("Generic airplane flying...");
  }
}

//Subclasses override it:

class CommercialAirplane extends Airplane {
  fly() {
    console.log("Commercial airplane flying passengers...");
  }
}

class MilitaryAirplane extends Airplane {
  fly() {
    console.log("Military airplane flying in combat mode...");
  }
}
// Now we can treat all airplanes as Airplane, and polymorphism handles the specifics:

function startFlight(airplane: Airplane) {
  airplane.fly(); // each subclass runs its own fly() behavior
}

startFlight(new CommercialAirplane());
startFlight(new MilitaryAirplane());
/* Output:
Commercial airplane flying passengers...
Military airplane flying in combat mode... */
// Same function call -> different behavior = Polymorphism
```
### Why This Matters?

Polymorphism provides three major benefits:
- Extensibility: Adding new airplane types doesn’t require editing existing code.
- Cleaner code: No type checks or branching logic to decide behavior.
- Shared contracts: Everything that "is an Airplane" is guaranteed to support .fly().

This is essential for design patterns such as Strategy, State, Factory Method, and Template Method — all heavily use polymorphism to replace conditionals with extensible behavior.

#### Polymorphism + The Other Pillars

- **Abstraction** defines what the common interface is
- **Inheritance** provides the mechanism to share and override behavior
- **Encapsulation** ensures each airplane hides its internal logic
- **Polymorphism** lets them all be used interchangeably

Together, they let software grow without rewriting existing parts.

## Quick Overview in Object relations

In OOP, objects interact in different ways. These relationships describe how strongly one object depends on another, how long they live together, and whether one can exist without the other.

We’ll cover the four basic relations:
- Dependency
- Association
- Aggregation
- Composition

### 1. Dependency (“uses”)

**Definition**:
One class _temporarily depends_ on another to perform an operation.
It’s the weakest relationship.

The dependent object is not stored anywhere — it's just used for a specific action.

**Example**:
```ts
class Printer {
  print(document: Document) {
    console.log("Printing:", document.content);
  }
}
```
`Printer` depends on `Document` _only while printing_.
If `Document` disappears afterwards, `Printer` doesn’t care.

**When to use:**
- Utility classes, helpers, functions that operate on parameters.

### 2. Association (“knows about”)

**Definition**:
A long-term relationship where one object _keeps a reference_ to another.

They can exist independently.

**Example**:
```ts
class Pilot {
  constructor(private name: string) {}

  assignAirplane(airplane: Airplane) {
    this.airplane = airplane; // long-term reference
  }
}
```
The pilot “knows” his airplane, but both can exist independently.

**When to use:**
- Objects that collaborate regularly but don’t own each other.

### 3. Aggregation (“has-a”, shared ownership)

**Definition**:
A special association where one object _contains_ another,
but the contained object **can live without the container**.

**Example**:
```ts
class Team {
  constructor(public members: Player[]) {}
}
```
Players exist even if the team is deleted.
This is **shared ownership**.

**When to use:**
- Collections of independent objects (teams, groups, playlists).

### 4. Composition (“has-a”, strong ownership)

**Definition**:
A stronger form of aggregation where one object owns another.
If the container dies, the contained object dies with it.

**Example**:
```ts
class Engine {}

class Car {
  private engine = new Engine(); // cannot exist without the car
}
```
The engine’s lifecycle depends entirely on the car.

**When to use:**
Parts that cannot logically exist outside their owner (engine in a car, wheel in a bike, wing in an airplane).

| Relation        | Description              | Lifetime     | Example                     |
|-----------------|---------------------------|--------------|-----------------------------|
| **Dependency**  | Uses temporarily          | Momentary    | Function taking a parameter |
| **Association** | Knows about               | Long-term    | Pilot ↔ Airplane            |
| **Aggregation** | Has-a (shared ownership)  | Independent  | Team → Players              |
| **Composition** | Has-a (strong ownership)  | Dependent    | Car → Engine                |
