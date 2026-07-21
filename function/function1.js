function greetWithName(fname = "Jarvis") 
{
    console.log("Hello "+ fname);
        
}

greetWithName("Lokesh");         // Hello Lokesh
greetWithName("Dhairya");        // Hello Dhairya
greetWithName();                 // Hello Jarvis (because of default set to Jarvis)