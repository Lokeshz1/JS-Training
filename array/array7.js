const fruits = ["Cherry","Apple","Banana"]

fruits.sort()                               // it will modifty original array into ascending order
console.log(fruits)                         // [ 'Apple', 'Banana', 'Cherry' ]

const sortedFruits = [...fruits].sort()        // used spread operator to not modify original one
console.log(fruits)                            // [ 'Cherry', 'Apple', 'Banana' ]
console.log(sortedFruits)                      // [ 'Apple', 'Banana', 'Cherry' ]

sortedFruits.reverse()                          // it will flip the order of original array
console.log(sortedFruits);                      // [ 'Cherry', 'Banana', 'Apple' ]

const numbers = [14,7,13,4]

const ascendingsort = [...numbers].sort((a,b)=>a-b);            // Requires a small function helper so it should not consider string
const decendingsort = [...numbers].sort((a,b)=>b-a);            // b - a
console.log(ascendingsort);                                     // [ 4, 7, 13, 14 ]
console.log(decendingsort);                                     // [ 14, 13, 7, 4 ]
console.log(decendingsort.reverse());                           // [ 4, 7, 13, 14 ]      

const wallet = [20,24,30,26]

const totalmoney = wallet.reduce((total, coin)=>total+coin,0)
console.log(totalmoney);                                        // 100

const words = ["JavaScript", "is", "awesome"];

// 1. reduce() moves Left-to-Right
const sentence = words.reduce((total, current) => total + " " + current);
console.log(sentence);                                                      // "JavaScript is awesome"

// 2. reduceRight() moves Right-to-Left
const reverseSentence = words.reduceRight((total, current) => total + " " + current);
console.log(reverseSentence);                                               // "awesome is JavaScript"