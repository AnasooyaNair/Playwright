"use strict";
/* For in loop
It is used to access the property names(keys) of an object or
the indexes of an array.

for of loop
It is used to access the values of an iterable, such as an array or a string.
 */
console.log("*******for in loop*********");
let fruit = ["Apple", "Orange", "Grape"];
for (let index in fruit) {
    console.log(index);
}
console.log("*******for of loop*********");
let flowers = ["Rose", "Jasmine", "Lotus"];
for (let flower of flowers) {
    console.log(flower);
}
