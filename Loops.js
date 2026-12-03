/*Loops
A looping js is a controlled structure that repeatedly executes a block of code as long as a specifies condition is satisfied.
Types:
for , while, do while
for loop 
for(initialisation;condition;increment/decrement){
}
*/
console.log("***Hello world**");
for (let i = 1; i <= 10; i++) {
  console.log("Hello World");
}

console.log("***print 1 to 10**");
for (let i = 1; i <= 10; i++) {
  console.log(i);
}
console.log("***print 25 to 35 using for**");
for (let i = 25; i <= 35; i++) {
  console.log(i);
}
console.log("***print even numbers from 1 to 10**");
for (let i = 1; i <= 10; i++) {
  if (i % 2 == 0) {
    console.log(i);
  }
}
console.log("***print sum of 1 to 10 using for**");
let sum = 0;
for (let i = 1; i <= 10; i++) {
  sum = sum + i;
  console.log(sum);
}

console.log("***print sum  even numbers from 1 to 10**");
let sumEven = 0;
for (let i = 1; i <= 10; i++) {
  if (i % 2 == 0) {
    sumEven = sumEven + i;
  }
}
console.log(sumEven);
/*while loop
initialisation
while(condition){
code
increment/decrement
}
*/
console.log("***print 1 to 5 using while**");
let i = 1;
while (i <= 5) {
   console.log(i);
  i++;
 
}
/*do while 
initialisation
do{
code
increment/decrement
}while(condition)
*/
console.log("***print 1 to 5 using do while**");
let k = 1;
do {
  console.log(k);
  k++;
} while (k <= 5);
/*Features
for                       while                         do while
Before execution       Before execution            After execution
Minim exe zero         times Minim exe zero        times Minim exe 1 time
initialisation inside   initialisation inside    before loop declaration
increment inside loop     inside loop                inside loop
*/

console.log("***print sum  even numbers from 1 to 10 using while loop**");
let j = 1;
let total = 0;
while (j <= 10) {
  if (j % 2 == 0) {
    total = total + j;
  }
console.log(total);
  j++;
}

console.log("***print sum of 1 to 10 using while**");
let totalSum = 0;
let m = 1;
while ( m <= 10) {
  totalSum = totalSum + m;
  console.log(totalSum);
  m++;
}


console.log("***print 25 to 35 using while**");
let u= 25;
while ( u <= 35) {
  console.log(u);
  u++
}


console.log("***print 25 to 35 using do while**");
let x= 25;
 do{
  console.log(x);
  x++
}while ( x <= 35)


