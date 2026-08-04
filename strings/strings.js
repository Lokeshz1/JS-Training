let tool = "Playwright"
let language = "JavaScript"
//result "Playwright"
console.log(tool);
console.log(tool.length);           //10

console.log(tool.charAt(2));        //a
console.log(tool.charAt(12));       //blank but no error

console.log(tool.indexOf("l"));     //1
console.log(tool.indexOf("K"));     //-1  no result so -1

console.log(tool.toLowerCase());    //playwright
console.log(tool.toUpperCase());    //PLAYWRIGHT

console.log(tool.includes("t"));    // t found so true
console.log(tool.includes("j"));    // j not found false

console.log(tool.concat(" "+language));   // Playwright JavaScript