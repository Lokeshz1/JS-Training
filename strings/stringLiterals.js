// When you want to have "" or ' inside a string there might be chances 
// string can misunderstood that like below and consider only half as string.

// let str = "My name is "Lokesh" and I am a Tester"  //syntax error
// let text = 'It's alright' //syntax error
let str = `My name is "Lokesh" and I am a Tester`;  // you can declare in backtick (String Literals)
let newstr = "My name is \"Lokesh\" and I am a Tester"; // Or used forward slash 

let text = 'It\'s alright';

let P = "Playwright is easy \nI am loving it"; // (\n) this will bring to new line
let q = `Hello
World!`;

console.log(str);
console.log(newstr);
console.log(P);
console.log(text);
console.log(`${str}, I feel ${P}`);     // backtick ${string} Interpolate variable
console.log(q);