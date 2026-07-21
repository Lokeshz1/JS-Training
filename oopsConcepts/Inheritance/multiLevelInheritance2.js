// LEVEL 1 — Base class
class LivingBeing {
  constructor(name) {
    this.name = name;
  }

  breathe() {
    return `${this.name} is breathing`;
  }

  reproduce() {
    return `${this.name} can reproduce`;
  }
}

// LEVEL 2 — Inherits from LivingBeing
class Animal extends LivingBeing {
  constructor(name, sound) {
    super(name);
    this.sound = sound;
  }

  makeSound() {
    return `${this.name} says: ${this.sound}`;
  }

  move() {
    return `${this.name} can move around`;
  }
}

// LEVEL 3 — Inherits from Animal (which inherits from LivingBeing)
class Dog extends Animal {
  constructor(name, breed) {
    super(name, "Woof");
    this.breed = breed;
  }

  fetch() {
    return `${this.name} fetches the ball!`;
  }
}

const dog = new Dog("Bruno", "Beagle");

// From LivingBeing (level 1)
console.log(dog.breathe());    // Bruno is breathing
console.log(dog.reproduce());  // Bruno can reproduce

// From Animal (level 2)
console.log(dog.makeSound());  // Bruno says: Woof
console.log(dog.move());       // Bruno can move around

// From Dog (level 3)
console.log(dog.fetch());      // Bruno fetches the ball!
console.log(dog.breed);        // Beagle