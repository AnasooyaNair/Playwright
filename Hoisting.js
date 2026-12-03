/*
Hoisting is a js behaviour where declarations are processed before execution of their scope.
Var is initialised to undefined, let and const remains in accessible in the temporal dead zone , and function declaration can be called before they appear in the code.

 */
//var
console.log("***********var hoisting****************")
console.log(a);
var a = "hello";
console.log(a);

//let
/*console.log("***********let hoisting****************")
console.log(b);
let b = "hello";
console.log(b);

//const
console.log("***********const hoisting****************")
console.log(age);
const age = 12;
console.log(age);*/