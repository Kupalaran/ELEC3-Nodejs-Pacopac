# ELEC 3 – Node.js Development

**Name:** Pacopac, Ace M.
**Section:** IV-BSIT A
**Course:** ELEC 3 – Node.js Development (Self-Paced Assignment)

---

## Repository Description

This repository holds my Node.js activities for the ELEC 3 self-paced assignment. Each activity has its own folder with the source code and screenshots of the program running. Work for each set was done on its own branch (`set-1`, `set-2`) and merged into `main` through a pull request. The `node_modules` folder is not included; run `npm install` to restore it.

---

## Set 1 – Node.js Fundamentals

| Activity | Description | Folder |
| --- | --- | --- |
| N1 – Project Setup and Package Management | A Node.js project created with `npm init`, with a regular dependency (`dayjs`), a dev dependency (`nodemon`), and a `start` script. | [Open N1](set1/n1-setup) |
| N2 – Modular Calculator | Command-line calculator split into custom CommonJS modules (`operations.js`, `formatter.js`), reading input from `process.argv`. | [Open N2](set1/n2-calculator) |
| N3 – File Manager using fs and path | Command-line tool that creates, reads, updates, deletes, and lists text files in a `files` folder using the `fs` and `path` modules. | [Open N3](set1/n3-file-manager) |

---

## How to Run the Activities

1. Install Node.js (which includes npm) and Git.
2. Clone this repository:
   ```bash
   git clone https://github.com/Kupalaran/ELEC3-Nodejs-Pacopac.git
   ```
3. Go into the repository folder:
   ```bash
   cd ELEC3-Nodejs-Surname
   ```
4. Make sure you are on `main` (merged sets) or switch to a set branch:
   ```bash
   git switch main
   ```
5. Go into an activity folder and run the commands below.

**Set 1 commands:**

```bash
# N1 - Project Setup
cd set1/n1-setup
npm install
npm start
```

```bash
# N2 - Modular Calculator
cd set1/n2-calculator
node index.js add 12 8
node index.js subtract 12 8
node index.js multiply 12 8
node index.js divide 12 8
node index.js average 10 20 35
```

```bash
# N3 - File Manager
cd set1/n3-file-manager
node index.js create notes.txt "Hello from N3"
node index.js read notes.txt
node index.js update notes.txt " - more text added"
node index.js delete notes.txt
node index.js list
```

**Note:** Run `npm install` inside N1 before `npm start`, because `node_modules` is not stored in this repository. N3 keeps its files in its own `files` folder.

---

## Screenshots

### N1 – Project Setup and Package Management
![N1 npm start output](set1/n1-setup/screenshots/output.png)

### N2 – Modular Calculator
![N2 output](set1/n2-calculator/screenshots/add.png)
![N2 output](set1/n2-calculator/screenshots/divide.png)
![N2 output](set1/n2-calculator/screenshots/subtract.png)

### N3 – File Manager
![N3 output](set1/n3-file-manager/screenshots/create.png)
![N3 output](set1/n3-file-manager/screenshots/delete.png)
![N3 output](set1/n3-file-manager/screenshots/list.png)
![N3 output](set1/n3-file-manager/screenshots/read.png)

---

## Technologies Used

- Node.js and npm
- npm packages: `dayjs`, `nodemon` (dev)
- Built-in modules: `fs`, `path`, `os`
- Git and GitHub (branches, commits, pull requests)
- Visual Studio Code

---

**Submitted by:** Your Full Name

**Section:** IV-BSIT A