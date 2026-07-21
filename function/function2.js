//  hoisting
greeting()          

function greeting()
{
    console.log("Hello World!");
}

//  hoisting
greetWithName("Lokesh")         // Hello Lokesh

function greetWithName(fname) 
{
    console.log("Hello "+ fname);
        
}
