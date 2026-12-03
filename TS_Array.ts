/*Using Array <Type> */
let num1: Array<number> = [10, 20, 30];
let q: Array<string> = ["Ram", "Shyam"];
console.log(num1);
console.log(q);
//using type[] - most common
let c:number[] =[1,2,3];
console.log(c);
let d:string[] = ["Annie", "Amy"];
console.log(d);

// Array with multiple types:(union types)
let details:(string | number)[] = ["Anu", 20 , "Playwright"];
console.log(details);

let data: (string | number | boolean)[] = [
  "Ram",
 25,
  true,
  "QA",
];
console.log(data);

//Array methods
//push
let fruit:string[] = ["Apple", "Orange"];
fruit.push("Mango");
console.log(fruit);

//pop
let fruits1:string[] = ["Apple", "Grape"];
fruits1.pop();
console.log(fruits1);

//unshift
let fruits2:string[] = ["Apple", "Grape"];
fruits2.unshift("Strawberry");
console.log(fruits2);

//shift
let fruits3:string[] = ["Apple", "Grape"];
fruits3.shift();
console.log(fruits3);

//slice
let fruits4:string[] = ["Apple", "Grape", "Mango", "Orange"];
fruits4.slice(1,4);
console.log(fruits4);


