
//Save the file before running [command: node Basics1.js]

console.log("Hello World");

console.log("Welcome to javascript basics");

//Var <= ES5    [Let const] newly introdused in ES6

//No need to menction the data type

let a = 7;
console.log(a);
console.log(typeof a);

let b = "Seven";
console.log(typeof b);

var c = 7.7;                     //Var keyword
console.log(typeof c);

let req = true;
console.log(typeof req);

var c = a+b+c;                     //Var keyword
console.log(c);
//We cannot redefine the variables with let keyword but redefining and reassigning are possible with var keyword

//Reassigning the variable is allowed in let 
let d = 7;
console.log(d);

d = a+b;
console.log(d);

// ! not operator is used only for boolean values
console.log(!req);

// const keyword will not allow to reassign or redefine the variables

const pi = 3.14;
console.log(pi);
console.log(typeof pi);

pi = a+b;      //Reassiging is not allowes in const keyword