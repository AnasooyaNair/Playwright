"use strict";
/*Using Array <Type> */
let num1 = [10, 20, 30];
let q = ["Ram", "Shyam"];
console.log(num1);
console.log(q);
//using type[] - most common
let c = [1, 2, 3];
console.log(c);
let d = ["Annie", "Amy"];
console.log(d);
// Array with multiple types:(union types)
let details = ["Anu", 20, "Playwright"];
console.log(details);
let data = [
    "Ram",
    25,
    true,
    "QA",
];
console.log(data);
//Array methods
//push
let fruit = ["Apple", "Orange"];
fruit.push("Mango");
console.log(fruit);
//pop
let fruits1 = ["Apple", "Grape"];
fruits1.pop();
console.log(fruits1);
//unshift
let fruits2 = ["Apple", "Grape"];
fruits2.unshift("Strawberry");
console.log(fruits2);
//shift
let fruits3 = ["Apple", "Grape"];
fruits3.shift();
console.log(fruits3);
