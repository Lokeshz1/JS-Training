console.log("Start");
try
{
    let obj = new Array(-5); // RangeError: Invalid array length
    console.log(obj);
}
catch(err)
{
    console.log(err.name);    // RangeError
    console.log(err.message); // Invalid array length
    console.log(err.stack);   // Full trace showing where it happened
}
finally
{
    console.log("Bye Bye - See you soon");
}
console.log("End");