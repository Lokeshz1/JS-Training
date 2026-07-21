let str=" JavaScript is awesome and JavaScript is powerful ";

console.log(str.length);

let trimmedstr=str.trim();

console.log(trimmedstr.length);

console.log(trimmedstr.startsWith("JavaScript"));

console.log(trimmedstr.endsWith("powerful"));

console.log(trimmedstr.includes("awesome"));

let newstr=trimmedstr.replaceAll("JavaScript","TypeScript")

console.log(newstr);