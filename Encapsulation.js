/* 
Encapsulation is a process of wrapping data and methods together inside a class and restricting direct access to the data. In Js it can be achived using private fields and gettere setter methods.
Data hiding plus controlled access.
Getter (get) - use to get or read a value.
Setter (set) - use to set or change a value.
*/
console.log("***encapsulation Student**");
class Student {
  #name = "Anasooya"; //private field

  getName() {
    //getter method
    return this.#name;
  }
}
let stName = new Student();
console.log(stName.getName());
//console.log(stName.name); --not possible
console.log("***encapsulation Employee**");
class Employee {
  #salary;

  constructor(salary) {
    this.#salary = salary;
  }

  getSalary() {
    return this.#salary;
  }
}
let empName = new Employee("50000");
console.log(empName.getSalary());

console.log("***encapsulation getter and setter person example**");
class Person {
  #name;

  constructor(name) {
    this.#name = name;
  }

  getName() {
    return this.#name;
  }

  setName(newName) {
    this.#name = newName;
  }
}
let p = new Person("Ram");
console.log(p.getName());
p.setName("Shyam");
console.log(p.getName());

console.log("***encapsulation getter and setter vehicle example**");
class Vehicle {
  #name;

  setName(name) {
    this.#name = name;
  }

  getName() {
    return this.#name;
  }
}
let vle = new Vehicle();
vle.setName("car");

console.log(vle.getName());

console.log("***encapsulation Employee Name and Salary**");
class Employee1 {
  #name;
  #salary;
  setName(name) {
    this.#name = name;
  }
  getName() {
    return this.#name;
  }
  setSalary(salary) {
    this.#salary = salary;
  }
  getSalary() {
    return this.#salary;
  }
}
let emName = new Employee1();
let empSalary = new Employee1();
emName.setName("Shyam");
empSalary.setSalary("50000");
console.log(emName.getName());
console.log(empSalary.getSalary());
