class Employee {
    constructor(name, age, salary)
    {
        this.name = name
        this.age = age
        this.salary = salary
        //this is a reference keyword which represent same/chid class object
        //super is a reference keyword which represent parent class object
    }

    getEmpDetails() 
    {
        console.log(`Employee Details will be printed here: Name: ${this.name}, Age: ${this.age}, Salary: ${this.salary} `);
    }
}

let emp1 = new Employee()
console.log(emp1.name);     // undefine
let emp2 = new Employee('Lokesh', 30, 80000)
let emp3 = new Employee('Jack', 28, 6000)
let emp4 = new Employee('ABC', 32, 10000)
console.log(emp2.name);     // Lokesh
console.log(emp3.age);      //28
console.log(emp4.salary);   //10000
emp2.getEmpDetails();       //Employee Details will be printed here: Name: Lokesh, Age: 30, Salary: 80000 