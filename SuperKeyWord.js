/* Super key word is used in child class to access the Parent class properties. Super is used to call the parent class constructor or access the parent class method.
Super()- calls the parent constructor.
super.methodName()- calls the parent method.
*/
console.log("*******Super Keyword Animal***********");
class Animal {
  eat() {
    console.log("Eating");
  }
}
class Dog extends Animal {
  bark() {
    //super.eat();
    console.log("Barking");
    super.eat();
  }
}

let dog = new Dog();
dog.bark();
//dog.eat();
console.log("*******Super Keyword Vehicle***********");
class Vehicle {
  start() {
    console.log("Acceleration applied");
  }
}
class Car extends Vehicle {
  stop() {
    super.start();
    console.log("Break applied");
  }
}

let car = new Car();
car.stop();
