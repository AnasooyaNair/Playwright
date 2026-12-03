/*
It is a function passed into another function as an argument and it is invoked after a specific task is completed.

 */
console.log("*******Callback function example**************");
function displayName() {
  console.log("Anasooya");
}

function showGreetings(callback) {
  console.log("Hello");
  callback();
}
showGreetings(displayName);

console.log("*******Callback function example cook**************");
function cook(callback) {
  console.log("cooking chicken");
  callback();
}

function serve() {
  console.log("food is ready to serve");
}
cook(serve);

console.log("******* Callback function example with argument **************");

function cookFood(callback, food) {
  console.log("cooking " + food);
  callback();
}

function serve() {
  console.log("food is ready to serve");
}
cookFood(serve, "chicken");

console.log("******* Callback function example adding **************");
function cal(a, b, callback) {
  let result = a + b;
  callback(result);
}

function display(result) {
  console.log("Sum =", result);
}

cal(10, 20, display);

console.log("******* Callback function employee details example with argument **************");

function empDetails(callback, name, salary) {
  console.log("The employee name: " + name);
  console.log("The employee salary: " + salary);
  callback(name);
}

function message(name) {
  console.log("Welcome " + name);
}
empDetails(message, "Anu", 60000);

/*Callback hell
It happens when we have many callbacks nested inside other callbacks. Making the code difficult to read ,understand and maintain
It is also called as pyramid of doom as the code starts looking like a pyramid.

*/
