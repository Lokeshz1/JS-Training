class Calculator {
  constructor(brand) {
    this.brand = brand;
  }

  // ✅ Non-static: needs an object, can access 'this'
  getBrand() {
    return `This calculator is made by ${this.brand}`;
  }

  // ✅ Static: belongs to class, cannot access 'this'
  static add(a, b) {
    return a + b;
  }

  static multiply(a, b) {
    return a * b;
  }
}

// Static — called on the CLASS directly
console.log(Calculator.add(3, 4));       // 7
console.log(Calculator.multiply(3, 4));  // 12

// Non-static — called on an OBJECT (instance)
const calc = new Calculator("Casio");
console.log(calc.getBrand()); // This calculator is made by Casio