//Conditional statements or decision making statements
//conditional statements are used to execute different block of code based on a condition.
//Types: if , if- else, if-else if-else, switch
//if-else used when we want to execute the code only when the condition is tdrue.
//syntax if (condition)
//{

//}
//if
console.log("***check whether a number is positive***");
let num = 10;
if (num > 0) {
  console.log("Number is Positive");
}
console.log("***eligible to vote***");
let age = 20;
if (age >= 18) {
  console.log("Eligible to vote");
}
console.log("***check username**");
let userName = "Admin";
if (userName == "Admin") {
  console.log("Welcome Admin");
}
console.log("***check salary**");
let salary = 40000;
if (salary >= 30000) {
  console.log("Eligible for loan");
}
console.log("***even numb**");
let numb = 10;
if (numb % 2 == 0) {
  console.log("Even number");
}
//if-else statement is used when we have two possible decisions.
//if the condition is true - if block
//if the condition is false - else block
/*if (condition){
condition is true
}else{
    //condition is false
    }*/
console.log("***even numb**");
let n = 5;
if (n % 2 == 0) {
  console.log("Even number");
} else {
  console.log("Odd number");
}

console.log("***check username**");
let user = "Adm";
if (user == "Admin") {
  console.log("Welcome Admin");
} else {
  console.log("Invalid user");
}
console.log("***check which is greater**");
let a = 20;
let b = 10;
if (a > b) {
  console.log("a is greater");
} else {
  console.log("b is greater");
}
/* the if else if else statement is used when we have multiple conditions to check
js checks each condition one by one. When it finds the first true condition it executes that block and skips the rest.
if(cond1){
}else if(cond2){
}else if(cond3){
}else{
    }
*/
let numbe = 75;

if (numbe > 0) {
  console.log("Positive");
} else if (numbe < 0) {
  console.log("Negative");
} else {
  console.log("Numb is zero");
}

//homework
console.log("***check role**");
let role = "Admin";
if (role == "Admin") {
  console.log("Admin Login");
} else if (role == "Student") {
  console.log("Student Login");
} else {
  console.log("Guest Login");
}

console.log("***check Weekend or Weekday**");
let day = "Sunday";
if (day == "Sunday") {
  console.log("Weekend");
} else if (day == "Saturday") {
  console.log("Weekend");
} else {
  console.log("Weekday");
}

console.log("***check which is greater**");
let x = 20;
let y = 10;
if (x > y) {
  console.log("x is greater");
} else if (y > x) {
  console.log("y is greater");
} else {
  console.log("Both are equal");
}

/*switch
switch(expression){
case value1: statement 
break;
case value2: statement 
break;
case value3: statement 
break;
default;
switch is a conditional statement in javascript used to execute one block of code from 
multiple possible cases based on the value of an expression
}
*/
console.log("****print dayname *****");
let dayValue = 7;
switch (dayValue) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  case 5:
    console.log("Friday");
    break;
  default:
    console.log("Invalid day");
}

console.log("****grade program *****");
let grade = "B";
switch (grade) {
  case "A":
    console.log("Excellent");
    break;

  case "B":
    console.log("Very Good");
    break;

  case "C":
    console.log("Good");
    break;

  case "D":
    console.log("Needs to Improve");
    break;

  case "F":
    console.log("Fail");
    break;

  default:
    console.log("Invalid Grade");
}
console.log("****user role program *****");
let userRole = "Anasooya";
switch (userRole) {
  case "Student":
    console.log("Welcome Student");
    break;

  case "Admin":
    console.log("Welcome Admin");
    break;

  case "Teacher":
    console.log("Welcome Teacher");
    break;

  default:
    console.log("Welcome Guest");
}

console.log("****calculator program *****");
let u = 5;
let v = 10;

let operator = "-";

switch (operator) {
  case "+":
    console.log(u + v);
    break;

  case "-":
    console.log(v - u);
    break;

  case "*":
    console.log(u * v);
    break;
  case "/":
    console.log(v / u);
    break;

  default:
    console.log("Invalid operator");
}

console.log("****Traffic Signal program *****");
let signal = "Violet";
switch (signal) {
  case "Red":
    console.log("Stop");
    break;

  case "Yellow":
    console.log("Ready");
    break;

  case "Green":
    console.log("Go");
    break;
    
  default:
    console.log("Invalid Signal");
}

console.log("****food menu program *****");
let menu = 3;
switch (menu) {
  case 1:
    console.log("Pizza");
    break;

  case 2:
    console.log("Sandwich");
    break;

  case 3:
    console.log("Frenchfries");
    break;
    
  default:
    console.log("Food item not available");
}
