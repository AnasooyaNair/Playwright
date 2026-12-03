//Loops
console.log("*************sum of numbers 1 to 10******************");
let sm: number = 0;
for (let j: number = 1; j <= 10; j++) {
  sm = sm + j;
}
console.log("The sum of numbers from 1 to 10 is " + sm);
console.log("************Print even numbers 1 to 10**************");
let l: number = 1;
while (l <= 10) {
  if (l % 2 == 0) {
    console.log(l);
  }
  l++;
}
console.log("***********Print odd numbers 1 to 10**************");
let p: number = 1;
do {
  if (p % 2 != 0) {
    console.log(p);
  }
  p++;
} while (p <= 10);
//Array
console.log("************Print each array element*******************");
let veg: string[] = ["Carrot", "Potato", "Brinjal"];
for (let i: number = 0; i < veg.length; i++) {
  console.log(veg[i]);
}
console.log("**********Length of an array*********************");
let scooter: string[] = ["Activa", "Fascino", "Jupiter"];
console.log("Length of scooter array is: " +scooter.length);

console.log("**********First element of an array*********************");
let colours: string[] = ["Red", "Blue", "Green"];
console.log("First element : "+colours[0]);

console.log("**********Print sum of array elements*******************");
let nbr: number[] = [10, 20, 30];
let sumArray: number = 0;
for (let q: number = 0; q <= 2; q++) {
  sumArray = sumArray + nbr[q];
}
console.log("The sum of array elements: " +sumArray);

console.log("*******Print even numbers from Array***************");
let nbrArray: number[] = [10, 23, 33, 40];
for (let r: number = 0; r <= 3; r++) {
  if (nbrArray[r] % 2 == 0) {
    console.log("Even numbers of Array: " + nbrArray[r]);
  }
}
console.log("*******check whether an element exist in array***************");
let cars: string[] = ["Alto", "Glanza", "i20"];
if (cars.includes("Punch")) {
  console.log("car exist");
} else {
  console.log("car does not exist");
}
