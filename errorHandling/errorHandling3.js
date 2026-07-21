console.log("Start");
try
{
    let a = 10;
    console.log(a.toUpperCase()); // TypeError: a.toUpperCase is not a function
}
catch(e) // any variable name works here
{
    console.log(e.name);    // TypeError
    console.log(e.message); // a.toUpperCase is not a function
    // console.log(e.stack);
}
finally
{
    console.log("Bye Bye - See you soon");
}
console.log("End");