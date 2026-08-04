let str=" JavaScript is awesome and JavaScript is powerful ";

console.log(str.length);

let trimmedstr=str.trim();

console.log(trimmedstr.length);

console.log(trimmedstr.startsWith("JavaScript"));           // true

console.log(trimmedstr.endsWith("powerful"));               // true

console.log(trimmedstr.includes("awesome"));                // true

let newstr=trimmedstr.replaceAll("JavaScript","TypeScript") 

console.log(newstr);            // TypeScript is awesome and TypeScript is powerful
