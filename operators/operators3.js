// Increament Operator
let a = 5;

// a = a++ : post-increment is evaluated first
// The expression a++ returns 5 (original value), then would increment a to 6,
// but that incremented value is immediately overwritten by the assignment.
// So a stays 5 after this line.
a = a++;

// Prints 5 (because post-increment assigned the old value back)
console.log(a); // first use/assign then increment

// Pre-increment: a is incremented from 5 to 6 first, then 6 is returned
console.log(++a); // first increment then use it/assign it

// After ++a, a is now 6
console.log(a);