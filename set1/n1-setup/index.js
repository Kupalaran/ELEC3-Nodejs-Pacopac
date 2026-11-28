// Name:     Pacopac, Ace M.
// Section:  IV-BSIT A
// Activity: N1 - Project Setup and Package Management


const dayjs = require('dayjs');   // regular dependency installed with npm

const name = 'Pacopac, Ace M.';
const today = dayjs().format('MMMM D, YYYY ');

console.log(`Hello! I am ${name}.`);
console.log(`This is my Node.js activity, run on ${today}.`);