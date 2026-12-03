/* jumping statement change the normal flow of execution in the program
break, continue, return

break - it is used to immediately stop a loop or switch statement
continue - it is used to skip the current iteration and move to next iteration
return - it is used to inside a function to return a value and stop execution of that program
*/
console.log("***print 1 to 5 using break**");
for (let i = 1; i <= 5; i++) {
  if (i == 3) {
    break;
  }
  console.log(i);
}
console.log("***print 1 to 5 using continue**");

for (let i = 1; i <= 5; i++) {
  if (i == 3) {
    continue;
  }
  console.log(i);
}
