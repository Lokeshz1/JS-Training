let a = 10; b = 20; c ="30"; z = "JS";

console.log(a+b+c);         //3030
console.log(a+c+b+z);       //103020JS
console.log(c+a+b);         //301020 if string comes with operator + it will concatenate
console.log(c-a);           //20 c consider as number

console.log(b-c-a);         //-20
console.log(c-a-b);         //0
console.log(c-a-z);         //NaN not a number because of z

console.log(c*a);           //300
console.log(z*a);           //NaN

console.log(c/a);           //3
console.log(b/c);           //0.66666
console.log(b/z);           //NaN

console.log(b/0);           //infinity divided by zero (0)
console.log(z/0);           // NaN