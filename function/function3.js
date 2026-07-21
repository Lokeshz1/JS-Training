function add(num1 = 0, num2 = 0) 
{
    let result = num1 + num2;
    return result;
}

console.log("Addition is "+ add(10,25));         // 35
console.log("Addition is "+ add("15",20));       // 1520

function subtraction(num1 = 0, num2 = 0) 
{  
    let result1 = num1 - num2;
    return result1;
}

console.log(subtraction(20, 8));                   // 12
console.log(subtraction(6));                        // 6