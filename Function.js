/*In js functions are used to create reusable blocks.
Function adv - code reusability, avoid code duplication, accept input using parameters, easy to understand and maintain
Types- Non parameterised fn , Parameterised fn 
Non param fn - It is a fn that does not accept any parameters.
syntax:
function functionName(){
}
*/
console.log("***display hello**");
function display() {
  console.log("hello");
}
display();

/* 
function - keyword used to create a function.
display - function name
() - parentheses
{} - function body
display() - function call
*/
console.log("***print hello and call twice**");
function sampleProgram() {
  console.log("hello");
}
sampleProgram();
sampleProgram();

console.log("***print personal details**");
function personalDetails() {
  let name = "Anasooya";
  let course = "playwright";
  let city = "Kochi";

  console.log("Name: " + name);
  console.log("course: " + course);
  console.log("City: " + city);
}

personalDetails();

console.log("***adding two numbers**");
function add() {
  let a = 2;
  let b = 3;
  sum = a + b;
  console.log("The sum is " + sum);
}
add();

console.log("***non param fn with return**");

/* 
a non param fn can also return a value
syntax:
function functionName(){
 return value;
}
*/
console.log("***check even or odd without return**");
function checkEvenOrOdd() {
  let num = 7;
  if (num % 2 == 0) {
    console.log("The number is even");
  } else {
    console.log("The number is odd");
  }
}
checkEvenOrOdd();

console.log("***check square of num**");
function checkSquareOfNumber() {
  let numb = 7;
  let square = numb * numb;
  console.log("The square of numb is " + square);
}
checkSquareOfNumber();

console.log("***return name**");
function getName() {
  let name = "Anasooya";
  return name;
}
let result = getName();
console.log(result);

console.log("***return a greeting msg**");
function greetingMsg() {
  let msg = "Hello Anasooya";
  return msg;
}
let message = greetingMsg();
console.log(message);

console.log("***add two numbers**");
function addNumbers() {
  let j = 5;
  let k = 10;
  let sum = j + k;
  return sum;
}
let resultSum = addNumbers();
console.log(resultSum);

console.log("***check even or odd with return**");
function checkEvenOrOdd() {
  let num = 7;
  if (num % 2 == 0) {
    return "even";
  } else {
    return "odd";
  }
}
let resultOddEven = checkEvenOrOdd();
console.log(resultOddEven);
/*paramerterised function:
syntax:
function fnname(param1, param2){
}
functionName(arg1, arg2)
It is a function that accept one or more parameters as input.
parameters are written inside the paranthesis.
*/

console.log("***Display Name**");
function showName(name) {
  console.log(name);
}
showName("Anasooya");

console.log("***add two numbers**");
function addTwoNumbers(j, k) {
  let sum = j + k;
  console.log(sum);
}
addTwoNumbers(1, 2);

console.log("***area of rectangle**");
function areaOfRect(length, breadth) {
  let area = length * breadth;
  console.log(area);
}
areaOfRect(3, 2);

/*paramerterised function with return:
syntax:
function functionName(param1, param2){
return value
}
let result = functionName(arg1, arg2)

*/

console.log("***return a student name parametrised**");
function studentName(name) {
  return name;
}
let studentDetails = studentName("Anasooya");
console.log(studentDetails);

console.log("***cal total marks parametrised**");
function marks(a, b, c) {
  let sum = a + b + c;
  return sum;
}
let marksCall = marks(10, 20, 8);
console.log(marksCall);

console.log("***square of numb parameterised with return**");
function checkSquareOfNumberparam(numb) {
  let square = numb * numb;
  return square;
}
let squareResult = checkSquareOfNumberparam(7);
console.log(squareResult);

console.log("***check even or odd parameterised without return**");
function checkEvenOrOdd(n) {
  if (n % 2 == 0) {
    console.log("The number is even");
  } else {
    console.log("The number is odd");
  }
}
checkEvenOrOdd(4);

console.log("***largest num parameterised with return**");
function checklargestNumb(u, v, w) {
  if (u > v && u > w) {
    console.log(u + "is the largest");
  } else if (v > u && v > w) {
    console.log(v + "is the largest");
  } else if (w > u && w > v) {
    console.log(w + "is the largest");
  } else {
    console.log("given numbers are equal");
  }
}
checklargestNumb(7, 8, 6);

console.log("***odd even parameterised with return**");
function checkEvenOrOdd(numb) {
  if (numb % 2 == 0) {
    return "even";
  } else {
    return "odd";
  }
}
let outputOddEven = checkEvenOrOdd(7);
console.log(outputOddEven);

console.log("***largest num parameterised with return**");
function checklargeNumb(u, v) {
  if (u > v) {
    return u + "is the largest";
  } else if (v > u) {
    return v + "is the largest";
  } else {
    return "Both equal";
  }
}
let outputlargeNumb = checklargeNumb(7, 8);
console.log(outputlargeNumb);

console.log("***return a student details**");
function studentDetials(name, place, course) {
  return "Name: " + name + " Place:" + place + " Course: " + course;
}
let studentProfile = studentDetials("Anasooya", "Kochi", "Playwright");
console.log(studentProfile);

console.log("***find product of three numbers parameterised with return**");
function productOfNum(p, q, r) {
  let product = p * q * r;
  return product;
}
let output = productOfNum(1, 2, 3);
console.log(output);
