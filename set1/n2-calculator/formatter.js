// Name:     Pacopac, Ace M.
// Section:  IV-BSIT A
// Activity: N2 - Modular Calculator (formatter module)


const symbols = {
  add: '+',
  subtract: '-',
  multiply: '*',
  divide: '/',
};

// Turns the numbers and result into a readable line, e.g. "12 + 8 = 20"
function formatResult(operation, numbers, result) {
  const shown = Number.isInteger(result) ? result : result.toFixed(2);
  if (operation === 'average') {
    return `Average of ${numbers.join(', ')} = ${shown}`;
  }
  return `${numbers[0]} ${symbols[operation]} ${numbers[1]} = ${shown}`;
}

module.exports = { formatResult };