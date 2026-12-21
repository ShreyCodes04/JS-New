let score = 33

console.log(typeof score); //number
console.log (typeof (score)); //number

let score1 = "33";

console.log(typeof score1); //string

let valueInNumber = Number(score1); //explicit conversion
console.log(typeof valueInNumber); //number

let score2 = "33abc";
let valueInNumber1 = Number(score2);
console.log(valueInNumber1); //NaN
console.log(typeof valueInNumber1); //number

let score3 = null;
let valueInNumber2 = Number(score3);
console.log(valueInNumber2); //0
console.log(typeof valueInNumber2); //number

let score4 = undefined;
let valueInNumber3 = Number(score4);
console.log(valueInNumber3); //NaN
console.log(typeof valueInNumber3); //number

let score5 = true;
let valueInNumber4 = Number(score5);
console.log(valueInNumber4); //1
console.log(typeof valueInNumber4); //number

let loggedIn = 0;
let valueInBoolean = Boolean(loggedIn);
console.log(valueInBoolean); //false
console.log(typeof valueInBoolean); //boolean

let loggedIn1 = "";
let valueInBoolean1 = Boolean(loggedIn1);
console.log(valueInBoolean1); //false
console.log(typeof valueInBoolean1); //boolean

let loggedIn2 = "Shreyan";
let valueInBoolean2 = Boolean(loggedIn2);
console.log(valueInBoolean2); //true
console.log(typeof valueInBoolean2); //boolean

let loggedIn3 = null;
let valueInBoolean3 = Boolean(loggedIn3);
console.log(valueInBoolean3); //false
console.log(typeof valueInBoolean3); //boolean

let loggedIn4 = undefined;
let valueInBoolean4 = Boolean(loggedIn4);
console.log(valueInBoolean4); //false
console.log(typeof valueInBoolean4); //boolean

let loggedIn5 = NaN;
let valueInBoolean5 = Boolean(loggedIn5);
console.log(valueInBoolean5); //false
console.log(typeof valueInBoolean5); //boolean

//************************** Operation ********************************

let str1= "Hello";
let str2= "Shreyan";

let str3 = str1 + str2; //concatenation
console.log(str3); //HelloShreyan

console.log("1" + 2); //12
console.log(1 + "2"); //12

console.log("1" + 2 + 2); //122
console.log(1 + 2 + "2"); //32

console.log(+true); //1
console.log(+false); //0

//console.log(true+); //not allowed

console.log(+""); //0
