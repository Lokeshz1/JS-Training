/*
  Exception Handling in JavaScript - Part 4: Stack Overflow (Infinite Recursion)

  A function that calls itself is called a "recursive" function.
  Every time a function is called, JavaScript reserves memory for it on the "call stack".

  If a function keeps calling itself with no stopping condition (base case),
  the call stack fills up completely — this is known as a "stack overflow".
  JavaScript then throws: RangeError: Maximum call stack size exceeded

  This example intentionally causes a stack overflow to show what it looks like.
  In real code, always give a recursive function a stopping condition so it eventually stops.
*/

function test()
{
    console.log("Test Function Calling");
    test(); // calls itself endlessly → stack overflow
}

test();
