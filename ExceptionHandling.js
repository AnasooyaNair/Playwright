/* An Exception is an unexpected error that occurs while a js prgm is running.
Exception handling means handling errors that occur while js program is running so that the prgm does not stop suddenly.
Js mainly uses try, catch, finally, throw.

try - contains code that cause error.
catch - handles the exception.
finally - executes whther an exception occurs or not.
throw - manually creates or throw an exception.

try{
//code that may cause an exception
}
catch(error) {// code to handle the exception
}
finally
*/
/*
console.log("**********try catch****************")
try{
    display()

}catch(error){
    console.log(error.message)
}
*/
/*console.log("**********try catch****************")
try{
   let a = 2+4;
   console.log(a);

}catch(error){
    console.log(error.message)
}*/

/*try{
   let name = null;
   console.log(name.length);

}catch(error){
    console.log(error.message)
}*/

/*try{
   

}catch(error){
    
}finally{
}*/

/*try {
  console.log("Try block executed");
} catch (error) {
  console.log("Error occurred");
} finally {
  console.log("Finally block executed");
}*/

/*try{
   let name = null;
   console.log(name.length);

}catch(error){
    console.log(error.message)
}finally{
    console.log("Finally block executed");
}*/

/*try{
   let number = 100;
   console.log(number.toUpperCase());

}catch(error){
    console.log(error.message)
}finally{
    console.log("Always executes");
}*/

//throw new Error("error message")

/*try {
  let age = 15;
  if (age < 18) {
    throw new Error("Not Eligible");
  }
  console.log("Eligible");
} catch (error) {
  console.log(error.message);
}*/

/*try {
  let number = 5;
  if (number < 0) {
    throw new Error("Not Valid");
  }
  console.log("Valid Number");
} catch (error) {
  console.log(error.message);
}*/

try {
  let password  = "123abc";
  if (password.length < 6) {
    throw new Error("password must contain 6 characters");
  }
  console.log("Valid password");
} catch (error) {
  console.log(error.message);
}
