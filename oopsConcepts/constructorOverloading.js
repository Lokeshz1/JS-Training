class Employee
{
    // This constructor is overwritten — JavaScript ignores it
    constructor(age) {
        this.age=age
    }

    // This constructor is also overwritten — JavaScript ignores it too
    constructor(age,name) {
        this.age=age
        this.name=name
    }

    // Only this constructor survives — the last one always wins in JavaScript
    constructor(age,name,salary) {
        this.age=age
        this.name=name
        this.salary=salary
    }
}
// Even though only one argument is passed, the third constructor runs
// So obj1.name and obj1.salary will be undefined
let obj1=new Employee(26)
console.log(obj1.age);   // 26
console.log(obj1.name);  // undefined — no second argument was passed
