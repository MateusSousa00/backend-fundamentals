// Practical Questions
/* ABSTRACTION - Model a Car where a Driver Only sees methods like:
start(); accelerate(); brake();
But a mechanic sees:
openHood(); changeOil(); checkEngineHealth();
Implement both user classes */
class Car {
  constructor(
    private fuel: number,
    private miles: number,
    private hood: boolean,
    private oil: string,
    private engineHealth: number
  ) {}
  start(){
    console.log(`Car starting with fuel at:${this.fuel}, already runned ${this.miles}.`)
  }
  accelerate() {
    this.miles++;
    this.fuel--;
    console.log(`Accelerating the car, increasing miles and decreasing fuel.`)
  }
  brake() {
    console.log(`Stopping the car at fuel: ${this.fuel} and miles: ${this.miles}`)
  }
  openHood() {
    this.hood = true;
    console.log(`Hood status: ${this.hood}.`)
  }
  changeOil(oil: string) {
    this.oil = oil
    console.log(`Removing old oil replacing for new Oil: ${this.oil}`)
  }
  checkEngineHealth() {
    console.log(`Checking Engine with health percentage of ${this.engineHealth}`)
  }
}

class Driver {
  constructor(private readonly car: Car) {}

  drive() {
    this.car.start()
    this.car.accelerate()
  }

  reduceSpeed() {
    return this.car.brake()
  }
}

class Mechanic {
  constructor(
    private readonly car: Car
  ) {}

  checkHood() {
    return this.car.openHood();
  }

  changeCarOil(oil: string) {
    return this.car.changeOil(oil)
  }

  checkEngine() {
    return this.car.checkEngineHealth()
  }
}

/* ENCAPSULATION - Create a BankAccount class that:
keeps balance private; exposes deposit(amount) and withdraw(amount);
throws errors for invalid operations;
includes a getter getBalance() but no direct field exposure; */
class BankAccount {
  constructor(
    private balance: number,
  ) {}

  deposit(amount: number) {
    if(amount <= 0) throw new Error('Invalid amount.')
    this.balance += amount
    console.log(`value of ${amount} succesfully deposited.`)
  }

  withdraw(amount: number) {
    if(amount <= 0) throw new Error('Invalid amount.')
    if(amount > this.balance) throw new Error("Insufficient funds")
    this.balance -= amount
    console.log(`value of ${amount} succesfully withdrawn.`)
  }

  getBalance() {
    return this.balance;
  }
}

/* INHERITANCE - Create a base class Shape with a method area().
Then create two subclasses:
Rectangle(width, height) → area = width * height
Circle(radius) → area = π * radius²
Demonstrate polymorphic behavior using an array of shapes. */
abstract class Shape {
  abstract area(): number
}

class Rectangle extends Shape {
  constructor(
    private width: number,
    private height: number
  ) {
    super()
  }

  area(): number {
      return this.width * this.height
  }
}

class Circle extends Shape {
  constructor(
    private radius: number
  ){
    super()
  }

  area(): number {
    let result = Math.PI * Math.pow(this.radius, 2)
    return result
  }
}

function calculateArea(shape: Shape) {
  return shape.area()
}

/* POLYMORPHISM - Create a base class Notification with a method send().
Then implement:
- EmailNotification
- SMSNotification
Override send() in each subclass to output a different message.
Write code that loops through a list of notifications and calls .send() on each. */

class NotificationTest {
  constructor(){}
  send() {
    console.log(`Notification sent`)
  }
}

class EmailNotification extends NotificationTest {
  constructor(){ super() }

  send(): void {
      console.log(`Email sent.`)
  }
}

class SMSNotification extends NotificationTest {
  constructor(){ super() }

  send(): void {
      console.log(`SMS sent.`)
  }
}

function sendNotification(object: NotificationTest) {
  return object.send();
}

/* RELATIONS - Implement all four object relations using simple examples:
Dependency: class A uses class B only as a method parameter
Association: class A has a reference to class B
Aggregation: class Team has a list of Players
Composition: class House creates and owns its Rooms */
//dependency
class Ball {}
class Player {
  usingB(ball: Ball) {
    console.log(`Player using ${ball}`)
  }
}

//association
class Book {}
class Reader {
  constructor(private book: Book) {}
  readABook(book: Book) {
    book = this.book;
  }
}

//aggregation
class Team {
  constructor(public players: Player[]) {}
}

//composition
class Room {}

class House {
  private rooms: Room[] = [new Room(), new Room()];
}
