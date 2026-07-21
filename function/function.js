function greeting()
{
    console.log("Hello World!");
}

greeting()      // Hello World!

function greetWithName(fname) 
{
    console.log("Hello "+ fname);
        
}

greetWithName("Lokesh")         // Hello Lokesh
greetWithName("Dhairya")        // Hello Dhairya
greetWithName()                 // Hello undefine (as no input parameter or argument)