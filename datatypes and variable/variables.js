/*
Variable declarion
var
let
const
*/

var fname="Lokesh"
var fname='Zade'  // Allowed
fname='LZ'        // Allowed
console.log(fname);
console.log('------------------');

let marks = 45
//let marks=67 // Not allowed it gives SyntaxError: Identifier 'marks' has already been declared
marks=55  // Allowed
console.log(marks);
console.log('------------------');

const a='ABC'
// const a='XYZ' // Not Allowed SyntaxError: Identifier 'a' has already been declared
// a='PQR'  // Throw TypeError: Assignment to constant variable. 
console.log(a);
console.log('------------------');