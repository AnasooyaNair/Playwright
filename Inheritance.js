/*
Inheritance is a OOPs concept where one class can acquire the properties and methods of another class.
Types-
Single Inheritance - One child class inherits from one parent class
syntax-
class Parent{
properties and methods
}
class Child extends Parent{
properties and methods
}
Parent class is also known as super class and base class
child class is also known as sub class and derived class.
Multi level inheritance -  It means inheritance happens through multiple levels(one class inherits from another class, and third class inherits from the second class)
syntax- class GrandParent {
properties and methods
}
class Parent extends GrandParent {
properties and methods
}
class Child extends Parent{
properties and methods
}
Hierarchical inheritance - It means multiple child classes inherit from the same parent class.
syntax- class Parent{
properties and methods
}
class Child1 extends Parent{
properties and methods
}
class Child 2extends Parent{
properties and methods
}

Multiple inheritance

*/
console.log("*******Single Inheritance***********");
class Parent {
  hair() {
    console.log("curly hair");
  }
}
class Child extends Parent {
  eyes() {
    console.log("brown colour eyes");
  }
}
let child = new Child();

child.eyes();
child.hair();

console.log("*******Single Inheritance Vehicle***********");
class Vehicle {
  start() {
    console.log("Vehicle started");
  }
}
class Car extends Vehicle {
  stop() {
    console.log("Car engine stopped");
  }
}
let car = new Car();

car.start();
car.stop();

console.log("*******Single Inheritance Person with constructor***********");
class Person {
  constructor(name) {
    this.name = name;
  }

  displayName() {
    console.log("Name:", this.name);
  }
}
class Employee extends Person {
  displayJob() {
    console.log("Job: Software Tester");
  }
}
let emp = new Employee("Anu");
emp.displayName();
emp.displayJob();

console.log("*******Multi level Inheritance Animal***********");
class Animal {
  eat() {
    console.log("Animal is eating");
  }
}
class Dog extends Animal {
  bark() {
    console.log("Dog is barking");
  }
}
class Puppy extends Dog {
  play() {
    console.log("Puppy is playing");
  }
}
let puppy = new Puppy();
puppy.play();
puppy.bark();
puppy.eat();

console.log("*******Multi level Inheritance Fruit***********");
class Fruit {
  colour() {
    console.log("Colour is yellow");
  }
}
class Mango extends Fruit {
  ripe() {
    console.log("Ripe mango");
  }
}
class Seed extends Mango {
  germinate() {
    console.log("Seed is germinating");
  }
}
let seed = new Seed();
seed.colour();
seed.ripe();
seed.germinate();

console.log(
  "*******Multi level Inheritance Person with constructor***********",
);
class Designation {
  constructor(name) {
    this.name = name;
  }

  displayName() {
    console.log("Name:", this.name);
  }
}
class Manager extends Designation {
  displayJob() {
    console.log("Mentoring employees");
  }
}

class Tester extends Manager {
  displayRole() {
    console.log("Job: Software Tester");
  }
}
let tst = new Tester("Anasooya");
tst.displayName();
tst.displayJob();
tst.displayRole();

console.log("*******Hierarchical Inheritance College***********");
class College {
  lib() {
    console.log("Student in library");
  }
}

class Electronics extends College {
  lab() {
    console.log("Digital lab");
  }
}

class Civil extends College {
  workshop() {
    console.log("Carpentry workshop");
  }
}

let elec = new Electronics();
let civ = new Civil();

elec.lib();
elec.lab();
civ.lib();
civ.workshop();

console.log("*******Hierarchical Inheritance Animal***********");
class Animals {
  eat() {
    console.log("Animal is eating");
  }
}

class Rabbit extends Animals {
  run() {
    console.log("Rabbit is running");
  }
}

class Cat extends Animals {
  sleep() {
    console.log("Cat is sleeping");
  }
}

let rab = new Rabbit();
let cat = new Cat();

rab.eat();
rab.run();
cat.eat();
cat.sleep();
