/*
An arrow function is a shorter syntax or define a function in js. It was introduced in ES6 and uses the arrow symbol =>
Two types- 
Non parameterised arrow fn and Parameterised arrow fn.
Non parameterised arrow fn - Syntax
const functionName = () => {
    }
    Non parameterised arrow fn with return - Syntax
const functionName = () => {
    return value;
    }
Parameterised arrow fn - syntax
const functionName =  (param1, param2) =>{

    }
Parameterised arrow fn with return - syntax
const functionName =  (param1, param2) =>{
        return value;
        }

*/
console.log("******Non parameterised arrow fn*********");
const display = () => {
  console.log("Hello");
};
display();

console.log("******Non parameterised arrow fn with return*********");
const show = () => {
  return "Anasooya";
};
let s = show();
console.log(s);

console.log("******Parameterised arrow fn *********");

const details = (name) => {
  console.log("Hello " + name);
};
details("Anasooya");

console.log("******Parameterised arrow fn with return*********");

const add = (a, b) => {
  return a + b;
};

let sum = add(2, 3);
console.log(sum);
