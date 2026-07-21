let trainers = ["Mukesh", "Mahesh", "Sanjay","Lokesh", "Vijay"] // Declare an array of three trainer names

let result = trainers.slice(0, 2) // slice(0, 2) extracts elements at index 0 and 1 — returns ["Mukesh", "Mahesh"]; index 2 is excluded

console.log(result); // Prints ["Mukesh", "Mahesh"]

let result1 = trainers.slice(1) // slice(1) with no end — extracts from index 1 to the end — returns ["Mahesh", to all]

console.log(result1);

console.log(trainers); // Prints the original array ["Mukesh", "Mahesh", "Sanjay"] — slice() does NOT modify the original array
// trainers.splice(1, 1)  // Commented out — would remove 1 element at index 1 ("Mahesh"), modifying the original array
// console.log(trainers); // Would print ["Mukesh", "Sanjay"]

console.log(trainers); // Prints ["Mukesh", "Ravi Shankar", "Mahesh", "Sanjay"]

trainers.splice(1, 0, "Udit") // splice(1, 0, "Udit"): start at index 1, delete 0 elements, insert "Udit" at position 1

console.log(trainers); // Prints [ 'Mukesh', 'Udit', 'Mahesh', 'Sanjay', 'Lokesh', 'Vijay' ]

trainers.splice(1, 2) // splice(1, 2): start at index 1, delete 2 elements ("Udit" and "Mahesh") — no new elements added

console.log(trainers); // Prints ["Mukesh", "Mahesh", "Sanjay"] — back to near-original state