/*
Syntax:
class ClassName{
}
*/
class Student {
  display() {
    console.log("Hello");
  }
}
//let objectName = new ClassName()

let obj = new Student();
obj.display();
console.log("***class with properties**");
class Employee {
    employeeName = "Anu"
    employeeAge =  22
    display(){
        console.log(this.employeeName, this.employeeAge)
    }

}
let emp = new Employee()
emp.display();
