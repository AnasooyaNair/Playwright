/*
It is a js file that contains variables, functions and classes that can be exported and imported into another files.
CommonJS and ESmodules are the two different module systems in js use to organise and
share code. CommonJS uses require() and module.exports , while ESmodules use 
import and export. ESmodules are the standardized modern js module system and are commonly used in modern application and playwright projects.
CommonJs is an older module system.

CommonJs

Math.js
function add(a,b){
return a+b;
}
module.exports = add

Test.js
const sum = require("./Math")
console.log(add(2,4));

ES module 

Math.js
export function add(a,b){
return a+b;
}

Test.js
import { add } from './Math.js';
console.log(add(2,4));

console.log("*****class login page*********")
file name LoginPage.js
class LoginPage{
    login(username, password){
    console.log(username);
    console.log(password);
    }
    logout(){
    console.log("logout");
    }
}
    module.exports = LoginPage;

file name Test.js
const LoginPage = require("./LoginPage")
const lpg = new LoginPage();
lpg.login("admin", "1234abc");
lpg.logout();

ES Module
LoginPage.js
export class LoginPage {

    login(username, password) {
        console.log(username);
        console.log(password);
    }

    logout() {
        console.log("logout");
    }
}


Test.js
import {LoginPage} from './LoginPage.js';
const lpg = new LoginPage();
lpg.login("admin", "1234abc");
lpg.logout();

 */

