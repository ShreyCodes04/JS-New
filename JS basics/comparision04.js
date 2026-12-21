console.log("2" > 1); //true
console.log("02" > 1); //true

console.log(null > 0); //false
console.log(null == 0); //false
console.log(null >= 0); //true

// reason equals operator (==) does not convert null to number, but greater than or equal to operator (>=) converts null to number. Hence, null >= 0 is true but null == 0 is false.

console.log(undefined > 0); //false
console.log(undefined == 0); //false
console.log(undefined >= 0); //false

console.log(undefined == null); //true 
// reason equals operator (==) converts undefined to null

console.log("2" == 2); //true
console.log("2" === 2); //false
