"use strict";
console.log("******if********");
let _age = 20;
if (_age >= 18) {
    console.log("Eligible to vote");
}
console.log("******if- else********");
let age1 = 20;
if (age1 >= 18) {
    console.log("Eligible to vote");
}
else {
    console.log("Not eligible to vote");
}
console.log("******else - if********");
let nb = 75;
if (nb > 0) {
    console.log("Positive");
}
else if (nb < 0) {
    console.log("Negative");
}
else {
    console.log("Numb is zero");
}
console.log("******switch********");
let tday = 5;
switch (tday) {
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
