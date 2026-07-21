let enteredUsername = "admi56n@emajil.com";
let enteredPassword = "lokesh@hj123";

const correctUsername = "admin@email.com";
const correctPassword = "admin@123";

if (correctUsername === enteredUsername) 
{
  if (correctPassword === enteredPassword) 
    {
        console.log("Login Successful");     
    } 
  else 
    {
        console.log("Invalid credentials");
    }  
} 
else 
{
    console.log("Invalid credentials");
}