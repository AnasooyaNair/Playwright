/* Array is a collection of multiple values stored in a single variable.
let  a= "apple";
let  b= "mango";
let  c= "grape";

let fruits = ["apple", "mango", "grape"]
There are two common ways to declare an array in js.
1. Using Array Literal []
let arrayName = [value1, value2, value3]
*/
let fruits = ["apple", "mango", "grape"]
console.log(fruits);
//2. Using array constructor
let fruits1 = new Array("orange", "strawberry", "banana");
console.log(fruits1);
/*Types of Array-
In js arrays are generally classified based on the type of values they contain
1. Homogenous Array: An array containing values of the same datatype.
 */
let num = [2,4,6,8];
console.log(num);
/*2. Hetrogenous Array- An array containing values of different datatypes*/
let data = ["Anasooya",2,true, 10.5];
console.log(data);
/* Array Methods

*/
console.log('*******push*********')
//Adds an element at the end of the array
let fruits2= ["apple", "banana"]
fruits2.push("orange");
console.log(fruits2);
console.log('*******pop*********')
//Removes an element at the end of the array
let fruits3= ["apple", "banana","mango"]
fruits3.pop();
console.log(fruits3);
//
console.log('*******unshift*********')
//Adds an element at the begining of the array
let fruits4= ["apple", "banana","mango"]
fruits4.unshift("orange");
console.log(fruits4);
console.log('*******shift*********')
//Removes an element at the begining of the array
let fruits5= ["apple", "banana","mango"]
fruits5.shift();
console.log(fruits5);
console.log('*******includes*********')
//Checks if value exists
let fruits6 = ["apple", "banana", "mango"];
console.log(fruits6.includes("mango"));
console.log(fruits6.includes("orange"));
console.log('*******indexOf*********')
//Returns the index of an element
let fruits7 = ["apple", "banana", "mango"];
console.log(fruits7.indexOf("banana"));
console.log('*******slice*********')
//Extracts path of an array without modifying the original array
let fruits8 = ["apple", "banana","orange", "mango"];
let r = fruits8.slice(1,3);
console.log(r);
console.log('*******splice*********')
//used to add, remove and replace element .
let fruits9 = ["apple", "banana","orange", "mango"];
let result = fruits9.splice(1,1);
console.log(result);
console.log(fruits9);
//remove multiple elements
let fruits10 = ["apple", "banana","orange", "mango"];
fruits10.splice(1,2);
console.log(fruits10);
//add an element using splice multiple elements
let fruits11 = ["apple", "banana","orange", "mango"];
fruits11.splice(1,0,"banana");
console.log(fruits11);
//add multiple elements using splice multiple elements
let fruits12 = ["apple", "banana","orange", "mango"];
fruits12.splice(1,0,"banana","orange");
console.log(fruits12);
//replace elements
let fruits13 = ["apple", "banana","orange"];
fruits13.splice(1,1,"mango");
console.log(fruits13);
//replace multiple elements
let fruits14 = ["apple", "banana","orange", "mango"];
fruits14.splice(1,2,"grape","pineapple");
console.log(fruits14);




