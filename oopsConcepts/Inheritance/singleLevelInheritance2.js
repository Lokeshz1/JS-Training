class Animal {
  describe() {
    return `I am an animal named ${this.name}`;
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super();     // this is mandatory else will get reference Error
    this.name = name;
    this.breed = breed;
  }

  describe() {
    const parentDesc = super.describe();   // call Animal's describe()
    return `${parentDesc} and I am a ${this.breed} dog`;  // extend it
  }
}

const dog = new Dog("Bruno", "Labrador");
console.log(dog.describe());
// I am an animal named Bruno and I am a Labrador dog