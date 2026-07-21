let toolname = "Playwright" // Declare a string variable for the tool name

let text = "Is Free Automation Tool By Microsoft" // Declare a string variable for the description

let price = 200 // Declare a number variable for the price

// console.log(toolname+" "+text+" Price is "+price); // Old way: string concatenation using + operator (commented out)

console.log(`${toolname} ${text} and Price is ${price}`);
// Template literal: embeds variables directly inside backtick string, 
// outputs "Playwright Is Free Automation Tool By Microsoft Price is 200"

let fname = "Anoop" // Declare another string variable for a first name

// console.log("Welcome "+fname); // Old way: concatenation (commented out)

console.log(`Welcome ${fname}`); // Template literal: outputs "Welcome Anoop"