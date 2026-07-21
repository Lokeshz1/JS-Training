function convertTemperature(value, type) 
{
    if (typeof value !== 'number')
    {
        return "Invalid input: value must be number";
    }

    if (type === 'C')
    {
        let Celsius = (value - 32) * 5/9;
        return Celsius.toFixed(2);
    }
    else if (type === 'F') 
    {
        let Fahrenheit = (value * 9/5) + 32;
        return Fahrenheit.toFixed(2);
    } 
    else 
    {
        return "Invalid type: type must be either 'C' or 'F'";
    }
}

console.log(convertTemperature(100, "C"));      // 37.78
console.log(convertTemperature(0, "F"));        // 32.00
console.log(convertTemperature("a", "h"));      // Invalid input: value must be number
console.log(convertTemperature(105, "f"));      // Invalid type: type must be either 'C' or 'F'