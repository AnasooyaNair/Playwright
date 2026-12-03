/*
It is an OOPs concept that hides the internal implementation details and shows only the
necessary functionality to the user.

 */
console.log("***Abstraction car example**");
class Car {
  start() {
    this.checkEngine();
    console.log("Car started");
  }
  checkEngine() {
    console.log("checking engine");
  }
}
let cr = new Car();
cr.start();
console.log("***Abstraction mobile example**");
class Mobile {
  #numb;
  constructor(numb) {
    this.#numb = numb;
  }
  makeCall() {
    this.connectNetwork();
    console.log("calling Ram " + this.#numb);
  }
  connectNetwork() {
    console.log("connecting to network");
  }
}

let mb = new Mobile("+91 9876543210");
mb.makeCall();

console.log("***Abstraction washing machine example**");
class WashingMachine {
  start() {
    this.fillWater();
    this.washingClothes();
    console.log("Washing completed");
  }
  fillWater() {
    console.log("Filling water");
  }
  washingClothes() {
    console.log("Washing clothes");
  }
}

let wm = new WashingMachine();
wm.start();


console.log("***Abstraction user validation example**");
class Login{
  loginUser(username, password){
 this.validateUser(username, password);
 console.log("Login successful");
  }
  validateUser(username, password) {
    if (username == "admin" && password == "1234abc") {
      console.log("User validated");
    } else {
      console.log("Invalid username or password");
    }
  }

}
let login = new Login();
login.loginUser("admin", "1234abc");