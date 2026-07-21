let names = ["Mini", "Ramya", "Manasa", "Pallavi", "Sathiya", "Soumi"] // Declare an array of six names

// includes() checks if "Sunil" exists in the array — prints false because "Sunil" is not in the array
console.log(names.includes("Sunil")); 

console.log(names.indexOf("Lokesh"));       //-1 as this is not in array
console.log(names.indexOf("Pallavi"));

console.log(names[7]);      
// As there is no element on 7 index it returns undefined
//Javascript won't throw error but java throw Array index out of bound

for (let value of names) // for...of loop: on each iteration, value holds the current element from names
{
    if (value === "Soumi") // Strict equality check — runs only when the current element is exactly "Soumi"
    {
        console.log("Record Found "); // Prints "Record Found" when the element "Soumi" is reached
    }
}