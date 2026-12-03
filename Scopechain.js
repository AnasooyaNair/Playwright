/*Scopechain is the mechanism used by js to resolve variables.
When js cannot find a variable in the current scope, it searches the parent scope and continues to
*/ 
let personName = "Anu";
function outer(){
let age = 20;
function inner(){
    let city = "Kochi";
    console.log(personName);
    console.log(age);
    console.log(city);
}
inner();
}
outer();

