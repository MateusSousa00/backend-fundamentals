# Theorical Questions

## 1. Abstraction

1. What is the purpose of abstraction in OOP?
  - Abstraction simplifies a complex real-world concept by exposing only what is relevant to a specific context and hiding unnecessary details.
2. Which of the following best describes abstraction?
    - **`a)` Hiding internal details and showing only what matters**
    - `b)` Reusing behavior from parent classes
    - `c)` Using many classes at once
    - `d)` Sharing data between objects

3. In an Airplane object, which details would not be part of the passenger’s abstraction?
    - `a)` Seats
    - `b)` Reserve seat method
    - **`c)` Altitude**
    - `d)` Seat list

## 2. Encapsulation

1. What problem does encapsulation solve?
  - Encapsulation protects the internal state of an object by restricting direct access and forcing interactions through controlled methods.
2. True or False: Encapsulation means “data hiding”.
  - True: but not for security, for integrity!
3. Which keyword in TypeScript controls visibility?
    - `a)` open
    - **`b)` public**
    - `c)` expose
    - `d)` export

4. Why should fields like speed or altitude be private inside the Airplane class?
  - Because the class must enforce rules on how these values change. Making them private prevents other objects from putting the airplane into an invalid or unsafe state.

## 3. Inheritance

1. Which phrase describes inheritance?
    - `a)` has-a
    - `b)` uses
    - **`c)` is-a**
    - `d)` builds-on
2. What is a common drawback of inheritance?
  - Its a normal behavior to use inheritance to get components of a class that we will not use, in this scenario is better to use composition over inheritance.
3. Given a class Bird, which of the following is a valid child class?
    - `a)` Wing
    **- `b)` Penguin**
    - `c)` Airport
    - `d)` FlightPlan

## 4. Polymorphism

1. Define polymorphism in one sentence.
  - Polymorphism let you call the same method in different objects, and each object decides how the method will behave.
2. Given a base class Payment, why might CreditCardPayment override process()?
  - Because each payment type has its own specific way of processing — credit cards must authorize transactions, banks must check balance, etc.
3. True or False: Polymorphism works only with inheritance.
  - True: JavaScript has duck typing — but in OOP theory, polymorphism comes from inheritance and interface contracts.

## 5. Object Relations

1. Which relation describes “temporary use”? Dependency
2. Which relation describes “shared ownership”? Agregation
3. Which relation describes “strong ownership”? Composition
4. Which relation fits the example: Team → Players? Agregation
5. Which relation fits the example: Car → Engine? Composition
