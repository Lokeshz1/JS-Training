class Employee {

    constructor(name, salary){
        this.name = name
        this.salary = salary
    }

    getName(){
        return this.name;
    }

    getSalary(){
        return this.salary;
    }
}

class QA extends Employee {

    constructor(name, salary, experience, task){
        super(name, salary)         // always use super first before this keyword
        this.experience = experience
        this.task = task
    }

    getExperience(){
        return this.experience;
    }

    getTask(){
        return this.task;
    }
}

let emp1 = new Employee("Samir", 75000)
console.log(emp1.getName());                                    // Samir
let emp2 = new QA ('Sam', 80000, 4.5, 'Automation Tester')
console.log(emp2.getName());                                    // Sam
console.log(emp2.getSalary());                                  // 80000
console.log(emp2.getExperience());                              // 4.5
console.log(emp2.getTask());                                    // Automation Tester