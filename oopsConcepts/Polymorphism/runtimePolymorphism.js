//Method Overriding
class Base {

    display() {
        console.log('Base class display');
    }
}

class Child extends Base {

    display() {
        super.display();                        // calling base class method
        console.log('Child class display');     // overriding that method
    }
}

let d1 = new Child();
d1.display();