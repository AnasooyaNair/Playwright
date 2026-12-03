/* */
console.log("*******non param fn********")
function display():void{
    console.log("hello");
}
display();
console.log("*******non param fn with return********")
function show():string{
    return "hello";
}
let s:string = show();
console.log(s);

console.log("*******param fn********")
function greet(name: string): void {
    console.log("Hello " + name);
}

greet("Anasooya");

console.log("*******param fn with return********")
function add(a: number, b: number): number {
    return a + b;
}
let sum: number = add(10, 20);
console.log(sum);

function checkEligibility(age: number): string {
    if (age>= 18) {
        return "Eligible for voting";
    } else {
        return "Not eligible for voting";
    }
}

console.log(checkEligibility(25));
console.log(checkEligibility(16));

