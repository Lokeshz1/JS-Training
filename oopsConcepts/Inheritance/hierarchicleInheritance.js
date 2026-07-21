// PARENT CLASS — shared by all children
class Animal {
  constructor(name) {
    this.name = name;
  }

  eat() {
    return `${this.name} is eating`;
  }

  sleep() {
    return `${this.name} is sleeping`;
  }
}

// CHILD 1
class Dog extends Animal {
  bark() {
    return `${this.name} says: Woof!`;
  }

  fetch() {
    return `${this.name} loves to fetch!`;
  }
}

// CHILD 2
class Cat extends Animal {
  meow() {
    return `${this.name} says: Meow!`;
  }

  purr() {
    return `${this.name} purrs softly...`;
  }
}

// CHILD 3
class Bird extends Animal {
  chirp() {
    return `${this.name} says: Tweet Tweet!`;
  }

  fly() {
    return `${this.name} is flying high!`;
  }
}

const dog  = new Dog("Bruno");
const cat  = new Cat("Whiskers");
const bird = new Bird("Tweety");

// All inherit eat() and sleep() from Animal
console.log(dog.eat());    // Bruno is eating
console.log(cat.sleep());  // Whiskers is sleeping
console.log(bird.eat());   // Tweety is eating

// Each has their own unique methods
console.log(dog.bark());   // Bruno says: Woof!
console.log(cat.meow());   // Whiskers says: Meow!
console.log(bird.fly());   // Tweety is flying high!

// They DON'T share each other's methods
console.log(typeof dog.meow);  // undefined — Dog can't meow!
console.log(typeof cat.bark);  // undefined — Cat can't bark!