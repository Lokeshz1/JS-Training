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

class AutomationExperts extends QA {

    constructor (name, salary, experience, task, automatedTestCase, scripting){
        super(name, salary, experience, task)
        this.automatedTestCase = automatedTestCase
        this.scripting = scripting
    }

    getAutomatedTestCase(){
        return this.automatedTestCase;
    }

    getScripting(){
        return this.scripting;
    }
}

let e1 = new AutomationExperts('ABC', 45000, 2, 'Testing', 25, 'Yes')
console.log(e1.getName());
console.log(e1.getSalary());
console.log(e1.getExperience());
console.log(e1.getTask());
console.log(e1.getAutomatedTestCase());
console.log(e1.getScripting());