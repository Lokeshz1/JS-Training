let arr = ["Selenium", "Playwright", "Cypress", "WDIO"] // Create an array with 4 elements

console.log(arr); // Prints the original array: ["Selenium", "Playwright", "Cypress", "WDIO"]

arr.unshift("QTP", "UFT") // unshift() inserts "QTP" and "UFT" at the BEGINNING of the array

console.log(arr); // Prints: ["QTP", "UFT", "Selenium", "Playwright", "Cypress", "WDIO"]

arr.shift() // shift() removes the FIRST element ("QTP") from the array

console.log(arr); // Prints: ["UFT", "Selenium", "Playwright", "Cypress", "WDIO"]

console.log(arr.length); // .length returns the current number of elements — prints 5