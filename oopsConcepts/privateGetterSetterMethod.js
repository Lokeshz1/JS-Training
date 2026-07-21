class Employee {
    #salary //Declaring #salary as a private field — must be declared at the top of the class (_salary - older JS version )
    //scope of private is only within the class

    constructor(name, age, salary) {
        this.name = name
        this.age = age
        this.#salary = salary   // storing salary in the private field
    }
    // Only methods inside this class can access #salary directly
    // getSalary() provides controlled read access from outside

    getSalary() {
        return this.#salary
    }

    // setSalary() provides controlled write access from outside
    setSalary(salary) {
        this.#salary=salary
    }
}
// Creating an Employee object
let emp1=new Employee("Avinash",28,"90000")
// Adding a new property "address" to this object — it did not exist in the class
// If it existed, this would update it; since it does not, it creates it
emp1.address="Bangalore"
console.log(emp1.name);
console.log(emp1.age);
console.log(emp1.address);
//console.log(emp1.#salary);      it would throw a SyntaxError because #salary is private
// Reading salary through the getter method (direct #salary access would fail)
console.log(emp1.getSalary());
// Updating salary through the setter method — this is the correct way
emp1.setSalary(40000)
console.log(emp1.getSalary());