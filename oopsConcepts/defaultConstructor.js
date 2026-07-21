class Employee
{
    // Declaring fields without initial values — they will be undefined until assigned
    name;
    age;
    salary;

}

// Creating an Employee object — no arguments needed since there is no constructor
let obj1=new Employee()

// Assigning values to the fields after the object is created
obj1.age=15
obj1.name="Tejaswini"
obj1.salary=15000

// Reading the values back using dot notation
console.log(obj1.age);
console.log(obj1.name);
console.log(obj1.salary);
