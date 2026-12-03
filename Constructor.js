/*A constructor is used to initialise an object.
It is automatically called when using new.
Its name is always constructor inside a class.
It can accept parameters .
Special type of method/fn.
A class can have only one constructor
JS does not support constructor overloading
It can contain staatements and call methods.
If no constructor is written then js provides defualt constructor behaviour
Types
1. Non parameterised constructor - Default constructor
A constructor that does not have any parameters.
syntax-
constructor(){
}
2. Parameterised constructor- 
syntax-
constructor(param1,param2){

*/
console.log("***non paramterised constructor**");
class Student {
  constructor() {
    console.log("hi");
  }
}
let st = new Student();

console.log("***paramterised constructor**");
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}
let p = new Person("Anu", 25);
console.log(p.name);
console.log(p.age);

console.log("*** Parameterized Constructor with Hardcoded Values and Method ***");
class Employee {
  constructor(name, age) {
    this.name = "Annie";
    this.age = 24;
  }
  show() {
    console.log("Name:", this.name);
    console.log("Age:", this.age);
  }
}
let e = new Employee();
e.show();

console.log("**param const - method calling***");
class Student1 {
  constructor(name, age) {
    this.name = name;
    this.age = age;
    this.display();
  }

  display() {
    console.log("Name:", this.name);
    console.log("Age:", this.age);
  }
}
let student1 = new Student1("Ram", 30);
