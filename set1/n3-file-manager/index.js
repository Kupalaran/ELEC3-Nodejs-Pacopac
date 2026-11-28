// Name:     Pacopac, Ace M.
// Section:  IV-BSIT A
// Activity: N3 - File Manager with fs and path


const fs = require('fs');
const path = require('path');

// Every file lives in the "files" subfolder, built with path.join (no hand-typed paths)
const FILES_DIR = path.join(__dirname, 'files');
fs.mkdirSync(FILES_DIR, { recursive: true });     // create the folder if missing

// node index.js create notes.txt "Hello"  ->  ['create', 'notes.txt', 'Hello']
const [command, fileName, ...words] = process.argv.slice(2);
const content = words.join(' ');

// path.basename keeps only the file name, so a file can't be made outside "files"
function getFilePath(name) {
  return path.join(FILES_DIR, path.basename(name));
}

function createFile(name, text) {
  const filePath = getFilePath(name);
  if (fs.existsSync(filePath)) {
    console.log(`"${name}" already exists. Use update to add text to it.`);
    return;
  }
  fs.writeFileSync(filePath, text);
  console.log(`Created "${name}".`);
}

function readFile(name) {
  try {
    const text = fs.readFileSync(getFilePath(name), 'utf8');
    console.log(`--- ${name} ---`);
    console.log(text);
  } catch (error) {
    if (error.code === 'ENOENT') {               // ENOENT = file not found
      console.log(`Error: "${name}" does not exist.`);
    } else {
      console.log(`Error: ${error.message}`);
    }
  }
}

function updateFile(name, text) {
  const filePath = getFilePath(name);
  if (!fs.existsSync(filePath)) {
    console.log(`Error: "${name}" does not exist. Use create first.`);
    return;
  }
  fs.appendFileSync(filePath, text);
  console.log(`Updated "${name}".`);
}

function deleteFile(name) {
  try {
    fs.unlinkSync(getFilePath(name));
    console.log(`Deleted "${name}".`);
  } catch (error) {
    if (error.code === 'ENOENT') {
      console.log(`Error: "${name}" does not exist.`);
    } else {
      console.log(`Error: ${error.message}`);
    }
  }
}

function listFiles() {
  const names = fs.readdirSync(FILES_DIR);
  if (names.length === 0) {
    console.log('The files folder is empty.');
    return;
  }
  console.log(`Files in ${FILES_DIR}:\n`);
  names.forEach((name, index) => {
    const filePath = path.join(FILES_DIR, name);
    console.log(`${index + 1}. Full path: ${filePath}`);
    console.log(`   File name: ${path.basename(filePath)}`);
    console.log(`   Extension: ${path.extname(filePath)}`);
    console.log(`   Contents:  ${fs.readFileSync(filePath, 'utf8')}\n`);
  });
}

// Commands that need a file name
const needsName = ['create', 'read', 'update', 'delete'];
if (needsName.includes(command) && !fileName) {
  console.log(`Error: "${command}" needs a file name, e.g. node index.js ${command} notes.txt`);
} else if (command === 'create') {
  createFile(fileName, content);
} else if (command === 'read') {
  readFile(fileName);
} else if (command === 'update') {
  updateFile(fileName, content);
} else if (command === 'delete') {
  deleteFile(fileName);
} else if (command === 'list') {
  listFiles();
} else {
  console.log('Usage: node index.js <create|read|update|delete|list> [file name] [text]');
}