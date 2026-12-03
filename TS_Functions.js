"use strict";
/* */
console.log("*******non param fn********");
function display() {
    console.log("hello");
}
display();
console.log("*******non param fn with return********");
function show() {
    return "hello";
}
let s = show();
console.log(s);
console.log("*******param fn********");
function greet(name) {
    console.log("Hello " + name);
}
greet("Anasooya");
console.log("*******param fn with return********");
function add(a, b) {
    return a + b;
}
let sum = add(10, 20);
console.log(sum);
function checkEligibility(age) {
    if (age >= 18) {
        return "Eligible for voting";
    }
    else {
        return "Not eligible for voting";
    }
}
console.log(checkEligibility(25));
console.log(checkEligibility(16));
