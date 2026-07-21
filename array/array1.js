let arr = ["Selenium", "Playwright", "Cypress", "WDIO"] // Create: declare an array with 4 string elements

console.log(arr); // Read: print the entire array — ["Selenium", "Playwright", "Cypress", "WDIO"]

console.log(arr.length); // Read: .length returns the number of elements in the array — prints 4

console.log(arr[0]); // Read: access element at index 0 — prints "Selenium"

console.log(arr[1]); // Read: access element at index 1 — prints "Playwright"

arr[3] = "WebDriverIO"; // Update: replace the element at index 3 ("WDIO") with "WebDriverIO"

console.log(arr[3]); // Read the updated element at index 3 — prints "WebDriverIO"