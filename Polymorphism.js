/*
It is an OOPs concept that means one method can have multiple forms or behaviour. In js it is commonly achieved through method overriding, where classes provide
their own implementation of a parent- class method.
*/
console.log("***Polymorphism  Animal example**");
class Animal {
  eat() {
    console.log("eating");
  }
}
class Dog extends Animal {
  sound() {
    super.eat();
    console.log("bark");
  }
}
let dg = new Dog();
dg.sound();

