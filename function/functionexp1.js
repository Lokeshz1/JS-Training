/* This is an ARROW FUNCTION stored in the variable 'fun2'
// Arrow functions are a short and modern way to write function expressions
// This function takes two parameters: num1 and num2

function multiplication (num1, num2)                 // Regular function
{                                                    // Hoisting possible
    return num1 * num2                               
}
multiplication(2,3)

let mul = function (num1, num2)                     // Call back function or Higher order function
{                                                   // Stored in Variable and No function name
    return num1 * num2                              // Hoisting not possible Referrence error
}
mul(3,4)


let fun2 = (num1, num2) =>                              // arrow function 
{                                                       // Call back function or Higher order function
    return num1*num2 ;                                  // Stored in Variable and No function name
}                                                       // Hoisting not possible Referrence error
*/

// Arrow function is the shorter syntax of function expression
// you can skip function keyword, return keyword and curly brackets
let fun2 = (num1, num2) => num1 * num2 ;                   // ARROW Function

let result = fun2(7,10);

console.log(result);