let trainer = ["Mukesh", true, 1515645, { "price": "250" }, ["Selenium", "Playwright", "AI Agent"]]
// trainer[0] → "Mukesh"                          — a string
// trainer[1] → true                              — a boolean
// trainer[2] → 1515645                           — a number
// trainer[3] → { price: "250" }                  — an object with one property
// trainer[4] → ["Selenium", "Playwright", "AI Agent"] — a nested array

// console.log(trainer); // Commented out — would print the entire array

console.log(trainer[4][2]); // Access the nested array at index 4, then get its element at index 2 — prints "AI Agent"

console.log(trainer[3].price); // Access the object at index 3 using dot notation to get the price property — prints "250"
// Alternative bracket notation: trainer[3]["price"] — both dot and bracket notation work for object properties

for (let i = 0; i < trainer.length; i++) 
{
    console.log(trainer[i]);
}