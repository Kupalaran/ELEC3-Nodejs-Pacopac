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

## Set 2 – Web Servers and APIs

| Activity | Description | Folder |
| --- | --- | --- |
| N4 – Basic HTTP Server | HTTP server built with the `http` module that serves HTML pages for `/`, `/about`, and `/contact`, and returns a `404` page for any other URL. | [Open N4](set2/n4-server) |
| N5 – REST-style API (Students) | Students API with GET, POST, PUT, and DELETE endpoints. Data is kept in an in-memory array. Endpoints are listed in the [N5 README](set2/n5-api/README.md). | [Open N5](set2/n5-api) |
| N6 – Middleware and API Testing | The students API extended with a logger middleware (method, URL, date/time) and a JSON middleware that sets `Content-Type` for every response. Endpoints were tested with an API client. | [Open N6](set2/n6-middleware) |

---

## How to Run the Activities

1. Install Node.js (which includes npm) and Git.
2. Clone this repository:
   ```bash
   git clone https://github.com/Kupalaran/ELEC3-Nodejs-Pacopac.git
   ```
3. Go into the repository folder:
   ```bash
   cd ELEC3-Nodejs-Pacopac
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

**Set 2 commands:**

All Set 2 servers use port `8000`, so run one at a time (stop it with `Ctrl + C`).

```bash
# N4 - Basic HTTP Server
cd set2/n4-server
npm start
# open http://localhost:8000, /about, /contact
```

```bash
# N5 - REST-style API
cd set2/n5-api
npm start
# API at http://localhost:8000/api/students
```

```bash
# N6 - Middleware and API Testing
cd set2/n6-middleware
npm start
# API at http://localhost:8000/api/students (each request is logged in the terminal)
```

**Students API endpoints (N5 and N6):**

| Method | Endpoint | What it does |
| --- | --- | --- |
| GET | `/api/students` | Returns all students |
| GET | `/api/students/:id` | Returns one student by id |
| POST | `/api/students` | Adds a student (`name` and `course` required) |
| PUT | `/api/students/:id` | Updates only the fields sent |
| DELETE | `/api/students/:id` | Removes a student |

Example JSON body for POST / PUT:

```json
{
  "name": "Ana Garcia",
  "course": "BSIT",
  "yearLevel": 3
}
```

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

### N4 – Basic HTTP Server
![N4 home page](set2/n4-server/screenshots/home.png)
![N4 about page](set2/n4-server/screenshots/about.png)
![N4 contact page](set2/n4-server/screenshots/contacts.png)
![N4 404 page](set2/n4-server/screenshots/404.png)

### N5 – REST-style API
![N5 GET all students](set2/n5-api/screenshots/get.png)

### N6 – Middleware and API Testing
![N6 GET request](set2/n6-middleware/screenshots/get.png)
![N6 POST request](set2/n6-middleware/screenshots/post.png)
![N6 PUT request](set2/n6-middleware/screenshots/put.png)
![N6 DELETE request](set2/n6-middleware/screenshots/delete.png)
![N6 404 response](set2/n6-middleware/screenshots/404.png)

---

## Technologies Used

- Node.js and npm
- npm packages: `dayjs`, `nodemon` (dev)
- Built-in modules: `fs`, `path`, `os`, `http`
- REST API concepts: routing, HTTP methods, status codes, JSON, middleware
- Git and GitHub (branches, commits, pull requests)
- Visual Studio Code

---

**Submitted by:** Pacopac, Ace M.

**Section:** IV-BSIT A