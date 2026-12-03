//String is a primitive datatype used to store text or sequence of characters
let name = "Anasooya";
let a = "hello";
console.log(name, a);

//toUpperCase - converts the string to upper case;
let newName = "Anasooya M";
console.log(newName.toUpperCase());
//toLowerCase - converts the string to lower case;
console.log(newName.toLowerCase());
//charAt returns the character at a particular index
console.log(newName.charAt(1));
//indexOf find the position of the character or string
console.log(newName.indexOf("M"));

//checks whether a string contain particular text
console.log(newName.includes("M"));
console.log(newName.includes("m"));

//replace replaces part of string
console.log(newName.replace("M", "A"));
console.log(newName.replace("m", "a"));

//trim removes space from begining and end
let username = "   admin   ";
console.log(username.trim());