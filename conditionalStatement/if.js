let age = 17

console.log("Start");

//if condition becomes true then only execute below block else will not execute
// condition not satisfy so below block ignored
if (age >= 18)      
{
  console.log("You are eligible to vote.");
}

console.log("Mid");

age = 21
// now condition satisfied
if (age >= 18) 
{
  console.log("You are eligible to vote.");
}

console.log("End");