// Level 1 — Grandparent
class Animal {
  constructor(name) {
    this.name = name;
  }
  breathe() { return `${this.name} breathes`; }
  eat()     { return `${this.name} eats`; }
}

// Level 2 — Children of Animal (Hierarchical)
class Dog extends Animal {
  bark() { return `${this.name} barks`; }
}

class Cat extends Animal {
  meow() { return `${this.name} meows`; }
}

// Level 3 — Grandchild of Animal via Dog (Multilevel)
class GoldenRetriever extends Dog {
  constructor(name) {
    super(name);
  }
  fetch() { return `${this.name} loves fetching!`; }
}
const gr = new GoldenRetriever("Buddy");
// From Animal (level 1)
console.log(gr.breathe());  // Buddy breathes
console.log(gr.eat());      // Buddy eats
// From Dog (level 2)
console.log(gr.bark());     // Buddy barks
// From GoldenRetriever (level 3)
console.log(gr.fetch());    // Buddy loves fetching!
// Cat's methods are NOT inherited (different branch)
console.log(typeof gr.meow);  // undefined