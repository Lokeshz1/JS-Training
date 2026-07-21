console.log("Start");
try
{
    // let a = 10  // ← this line is commented out, so "a" does not exist
    console.log(a); // ReferenceError: a is not defined
}
catch(err)
{
    console.log(err.name);    // ReferenceError
    console.log(err.message); // a is not defined
    console.log(err.stack);
}
finally
{
    // This runs regardless of success or failure
    console.log("Bye Bye - See you soon");
}
console.log("End");