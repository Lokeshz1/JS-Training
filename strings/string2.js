let result = 10 + 20 + "PW" + 20 / 2 + "JS" + 10 + 10
// Step-by-step evaluation (left to right):
// 10 + 20       → 30               (both numbers, addition)
// 30 + "PW"     → "30PW"           (number + string = string concatenation)
// "30PW" + 10   → "30PW10"         (20/2 = 10 first due to BODMAS, then concatenated)
// "30PW10" + "JS" → "30PW10JS"     (string concatenation)
// "30PW10JS" + 10 → "30PW10JS10"   (string concatenation)
// "30PW10JS10" + 10 → "30PW10JS1010" (string concatenation)

console.log(result); // Prints "30PW10JS1010"
