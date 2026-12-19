"use strict"; //Treat all JS Code as newer version. strict mode is a way to opt in to a restricted variant of JavaScript, thereby implicitly opting-out of "sloppy mode". It makes it easier to write "secure" JavaScript. Strict mode changes previously accepted "bad syntax" into real errors. For example, in normal JavaScript, mistyping a variable name creates a new global variable. In strict mode, this will throw an error, making it impossible to accidentally create a global variable.

// alert(3+3); //alert is a method which is used to display an alert box with a specified message and an OK button. It is used to make the user aware of something. It is a blocking method, which means that it will stop the execution of the code until the user clicks on the OK button. used in browser not in node.js

//differnt data types in JS
//1. Primitive data types: number, string, boolean, null, undefined, symbol
//2. Non-primitive data types: object, array, function

//Primitive data types are immutable (cannot be changed) and are stored in stack memory. Non-primitive data types are mutable (can be changed) and are stored in heap memory.

//null is a primitive data type that represents the intentional absence of any object value. It is one of JavaScript's primitive values and is treated as falsy for boolean operations. It is often used to indicate that a variable should not point to any object or value.

//symbol is a primitive data type that represents a unique identifier. It is often used to create unique property keys for objects, ensuring that they do not conflict with other properties or methods. Symbols are immutable and can be used to create private properties in objects.

let age = 25; //number
console.log(typeof age);
console.log(typeof null); //object
console.log(typeof undefined); //undefined