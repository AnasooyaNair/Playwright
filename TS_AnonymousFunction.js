"use strict";
/* An Anonymous fn in ts is a fn without a fn name. It is usually assigned to a variable.
 */
console.log("*******Anon Non parametrised fn*************");
let show = function () {
    console.log("good afternoon");
};
show();
console.log("********Anon Non parametrised fn with return************");
let display = function () {
    return "good morning";
};
console.log(display());
console.log("*****Anon parametrised fn****************");
let add = function (a, b) {
    let sum = a + b;
    console.log("The sum is: ", sum);
};
add(2, 5);
console.log("*******Anon parametrised fn with return*************");
let add1 = function (p, q) {
    return p + q;
};
let result1 = add1(10, 20);
console.log(result1);
console.log("********************");
