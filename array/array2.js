let arr = ["Selenium", "Playwright", "Cypress", "WDIO"] // Create an array with 4 elements

console.log(arr); // Prints the original array: ["Selenium", "Playwright", "Cypress", "WDIO"]

arr.push("Tosca", "Zalenium", "TestRigor") // push() adds "Tosca", "Zalenium", "TestRigor" to the END of the array

console.log(arr); // Prints the expanded array: ["Selenium", "Playwright", "Cypress", "WDIO", "Tosca", "Zalenium", "TestRigor"]

arr.pop() // pop() removes the LAST element ("TestRigor") from the array — modifies the original array

console.log(arr); // Prints the array after removal: ["Selenium", "Playwright", "Cypress", "WDIO", "Tosca", "Zalenium"]