console.log('for loop')

for (let i=2; i<=10; i=i+2)
{
    console.log("even numbers are:"+ i)
}

console.log('while loop')
let j=2;
while (j<=10)
{
    console.log('even numbers are:'+ j)
    j=j+2
}

console.log('do while loop')
let k=2;
do
{
    console.log('even numbers are:'+k)
    k=k+2
}
while(k<=10)

console.log('for each loop')
let fruits = ["apple","chikoo","banana", "pineapple"] 

fruits.forEach (function(fruit)
{
    console.log(fruit)
});

console.log('for of loop')
const x = [1,2,3,4,5]
for (const num of x) 
{
    console.log(num)    
}

console.log('for in loop')
let emp = {
    'name':'Lokesh',
    'age':30,
    'role':'Automation Tester'
}

for (const key in emp) 
{
    console.log(`${key}:${emp[key]}`);
}