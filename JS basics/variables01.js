const accountId = 12345
let accountEmail = "shrey@gmail.com"
var accPass = "4321"
accountCity = "Kolkata"
let accountState; //undefined

//accountId = 54321 *Not allowed because accountId is a constant variable

console.log(accountId);

console.table([accountId, accountEmail, accPass, accountCity]);

accountEmail = "neel@gmail.com"
accPass = "1234"
accountCity = "Mumbai"

console.table([accountId, accountEmail, accPass, accountCity]);

/*
dont use var due to its global scope and hoisting issues. Use let and const instead for block-scoped variables.
*/

