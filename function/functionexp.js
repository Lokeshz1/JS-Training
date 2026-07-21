// IMPORTANT: This line tries to call fun1 BEFORE it is defined below
// Function expressions are NOT hoisted — hoisting means JavaScript moves declarations to the top
// Since function expressions are not hoisted, JavaScript does not know what fun1 is yet
// This line will throw a ReferenceError: Cannot access 'fun1' before initialization
// fun1();                          // ReferenceError

let fun1 = function ()              // please make sure No function name 
{
    console.log("Hello Welcome to JS");
    
}

fun1();


// console.log(fun2(2,5));          // ReferenceError because Hoisting not possible in function expression and arrow function

let fun2 = function (num1, num2)    // please make sure No function name 
{
    return num1 * num2    
} 

console.log(fun2(5,6)); 