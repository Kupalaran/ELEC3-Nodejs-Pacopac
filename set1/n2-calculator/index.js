// Name:     Pacopac, Ace M.
// Section:  IV-BSIT A
// Activity: N2 - Modular Calculator (main program)


const os = require('os');                         // built-in module
const operations = require('./operations');       // custom module
const { formatResult } = require('./formatter');  // custom module

// node index.js add 12 8  ->  process.argv = [node, index.js, 'add', '12', '8']
const [operation, ...rawNumbers] = process.argv.slice(2);
const numbers = rawNumbers.map(Number);           // '12' -> 12, 'abc' -> NaN

console.log(`Calculator run by: ${os.userInfo().username}`);

if (!operation || numbers.length === 0) {
  console.log('Usage: node index.js <add|subtract|multiply|divide|average> <numbers>');
  process.exit(1);
}

if (numbers.some(Number.isNaN)) {
  console.log('Error: all values after the operation must be numbers.');
  process.exit(1);
}

if (!Object.hasOwn(operations, operation)) {   // only our own functions
  console.log(`Error: unknown operation "${operation}". Use add, subtract, multiply, divide, or average.`);
  process.exit(1);
}

if (operation !== 'average' && numbers.length !== 2) {
  console.log(`Error: "${operation}" needs exactly 2 numbers.`);
  process.exit(1);
}

try {
  const result = operation === 'average'
    ? operations.average(numbers)
    : operations[operation](numbers[0], numbers[1]);
  console.log(formatResult(operation, numbers, result));
} catch (error) {
  console.log(`Error: ${error.message}`);       // e.g. divide by zero
}