// Name:     Pacopac, Ace M.
// Section:  IV-BSIT A
// Activity: N2 - Modular Calculator (operations module)


function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    // JavaScript would return Infinity, so we stop it ourselves
    throw new Error('Cannot divide by zero.');
  }
  return a / b;
}

function average(numbers) {
  const total = numbers.reduce((sum, n) => sum + n, 0);
  return total / numbers.length;
}

// Export the functions so other files can require() them
module.exports = { add, subtract, multiply, divide, average };