// // API : Restful Booker

try 
{
    let response = await fetch("https://restful-booker.herokuapp/ping");
    console.log(response.status);
    console.log(response.statusText);
}
catch(e)
{
    console.log(e.name);
    console.log(e.message);
}
finally
{
    console.log('Error Handled Successfully');
}
