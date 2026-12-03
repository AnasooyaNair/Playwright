/* OOPs stands for obj oriented programming system. It is a programming approach where we organise our program using objects and classes
Class- A class is a blueprint used to create objects.
Object- An object in js is a collection of properties and methods stored as key value pairs.
1. Object literals - an object literal is an object created directly using curly brackets.
syntax -
Let objectName = {
    key1 : "value1",
    key2: "value2"
}
*/
let student = {
  name: "Anasooya",
  course: "Playwright",
};
console.log(student.name);
console.log(student.course);

/*student - object name
name and age - properties
anasooya and playwright - property values
object.propertyName - to access  the  propety value 
{} - defines obj lierals
*/
console.log("********object literal with function*********");
//Syntax:
/* Normal - methodName : function(){
}short hand - methodName(){} */
let employee = {
    name: "Anasooya",
   

    display: function() {
        console.log("Employee name is "+ this.name);
    }
};

employee.display();

console.log("********calculator  obj literal with multple method*********");
let calculator = {
    add: function(a,b){
        return a+b;

    },
    subtract: function(a,b){
        return a-b;

    },
    multiply: function(a,b){
        return a*b;
        
    }

}
console.log(calculator.add(1,2));
console.log(calculator.subtract(6,3));
console.log(calculator.multiply(4,7));
console.log("********short hand method*********");
let person = {
    name : "Ram",
    age: 20,
    details(){
        console.log(this.name + " " +this.age );
        
        

    }

}
person.details()

console.log("********modify obje property*********");
let student1 = {
    name : "Shyam",
    age: 18
   

}
console.log(student1.name);
console.log(student1.age);
//Modify
student1.name = "Dhyan"
console.log(student1.name);

student1.age = 24;
console.log(student1.age);

//Add
student1.course = "Playwright"
console.log(student1);

//Delete
delete student1.age
console.log(student1);

console.log("********name obje property*********");
let details = {
    firstName: "Anasooya",
    lastName: "M",
    fullName(){
        console.log(this.firstName + " " +this.lastName );
    }
}
details.fullName();
