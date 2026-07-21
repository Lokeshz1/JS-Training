let a = 999999999999999;   
let b = 9999999999999999;  
console.log(a);     // a will be 999999999999999
console.log(b);     // b will be 10000000000000000

let c = 123e5;    d = 123e-5;   
console.log(c);     // 12300000 
console.log(d);     // 0.00123

let x = true;
let y = 1;

console.log(x == y);        //true  (1, 1)
console.log(x === y);       //false   strict comparison including data type

let p = 0.1;
let q = 0.2;

console.log(p+q);   // not 100% accurate