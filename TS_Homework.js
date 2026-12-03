"use strict";
//Loops
console.log("*************sum of numbers 1 to 10******************");
let sm = 0;
for (let j = 1; j <= 10; j++) {
    sm = sm + j;
}
console.log("The sum of numbers from 1 to 10 is " + sm);
console.log("************Print even numbers*******************");
let l = 1;
while (l <= 10) {
    if (l % 2 == 0) {
        console.log(l);
    }
    l++;
}
console.log("***********Print odd numbers********************");
let p = 1;
do {
    if (p % 2 != 0) {
        console.log(p);
    }
    p++;
} while (p <= 10);
//Array
console.log("************Print each array element*******************");
let veg = ["Carrot", "Potato", "Brinjal"];
for (let i = 0; i < veg.length; i++) {
    console.log(veg[i]);
}
console.log("**********Length of an array*********************");
let scooter = ["Activa", "Fascino", "Jupiter"];
console.log("Length of scooter array is: " + scooter.length);
console.log("**********First element of an array*********************");
let colours = ["Red", "Blue", "Green"];
console.log("First element : " + colours[0]);
console.log("**********Print sum of array elements*******************");
let nbr = [10, 20, 30];
let sumArray = 0;
for (let q = 0; q <= 2; q++) {
    sumArray = sumArray + nbr[q];
}
console.log("The sum of array elements: " + sumArray);
console.log("*******Print even numbers from Array***************");
let nbrArray = [10, 23, 33, 40];
for (let r = 0; r <= 3; r++) {
    if (nbrArray[r] % 2 == 0) {
        console.log("Even numbers of Array: " + nbrArray[r]);
    }
}
console.log("*******check whether an element exist in array***************");
let cars = ["Alto", "Glanza", "i20"];
if (cars.includes("Punch")) {
    console.log("car exist");
}
else {
    console.log("car does not exist");
}
