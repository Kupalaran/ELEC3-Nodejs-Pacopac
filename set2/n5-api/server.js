// Name:     Pacopac, Ace M.
// Section:  IV-BSIT A
// Activity: N5 - REST-style API (students)
// Date:     2026-12-05

const http = require('http');

const PORT = 8000;

// Data is kept in an array (no database needed). Starts with 3 sample students.
let students = [
  { id: 1, name: 'Juan Dela Cruz', course: 'BSIT', yearLevel: 4 },
  { id: 2, name: 'Maria Santos', course: 'BSCS', yearLevel: 3 },
  { id: 3, name: 'Pedro Reyes', course: 'BSIT', yearLevel: 2 },
];

// ---------- Helpers ----------

// Sends any data as JSON with a status code
function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

// Reads the request body (it arrives in chunks) and turns it into an object
function getBody(req, res, callback) {
  let body = '';
  req.on('data', (chunk) => {
    body += chunk;
  });
  req.on('end', () => {
    try {
      callback(JSON.parse(body));
    } catch (error) {
      sendJson(res, 400, { message: 'Invalid JSON in request body' });
    }
  });
}

// Next id = highest existing id + 1 (so ids never repeat after a delete)
function nextId() {
  return students.reduce((max, s) => Math.max(max, s.id), 0) + 1;
}

// ---------- Route handlers ----------

// GET /api/students
function getStudentsHandler(req, res) {
  sendJson(res, 200, students);
}

// GET /api/students/:id
function getStudentByIdHandler(req, res, id) {
  const student = students.find((s) => s.id === id);
  if (student) {
    sendJson(res, 200, student);
  } else {
    sendJson(res, 404, { message: `Student with id ${id} not found` });
  }
}

// POST /api/students
function createStudentHandler(req, res) {
  getBody(req, res, (data) => {
    if (!data.name || !data.course) {
      sendJson(res, 400, { message: 'name and course are required' });
      return;
    }
    const newStudent = {
      id: nextId(),
      name: data.name,
      course: data.course,
      yearLevel: data.yearLevel || 1,
    };
    students.push(newStudent);
    sendJson(res, 201, newStudent);
  });
}

// PUT /api/students/:id
function updateStudentHandler(req, res, id) {
  const student = students.find((s) => s.id === id);
  if (!student) {
    sendJson(res, 404, { message: `Student with id ${id} not found` });
    return;
  }
  getBody(req, res, (data) => {
    // Only change the fields that were sent
    if (data.name) student.name = data.name;
    if (data.course) student.course = data.course;
    if (data.yearLevel) student.yearLevel = data.yearLevel;
    sendJson(res, 200, student);
  });
}

// DELETE /api/students/:id
function deleteStudentHandler(req, res, id) {
  const index = students.findIndex((s) => s.id === id);
  if (index === -1) {
    sendJson(res, 404, { message: `Student with id ${id} not found` });
    return;
  }
  const [removed] = students.splice(index, 1);
  sendJson(res, 200, { message: `Student with id ${id} deleted`, student: removed });
}

// Any other route
function notFoundHandler(req, res) {
  sendJson(res, 404, { message: 'Route not found' });
}

// ---------- Server and routing ----------

const server = http.createServer((req, res) => {
  // Matches /api/students/3 and captures the 3
  const idMatch = req.url.match(/^\/api\/students\/(\d+)$/);
  const id = idMatch ? Number(idMatch[1]) : null;

  if (req.url === '/api/students' && req.method === 'GET') {
    getStudentsHandler(req, res);
  } else if (req.url === '/api/students' && req.method === 'POST') {
    createStudentHandler(req, res);
  } else if (id && req.method === 'GET') {
    getStudentByIdHandler(req, res, id);
  } else if (id && req.method === 'PUT') {
    updateStudentHandler(req, res, id);
  } else if (id && req.method === 'DELETE') {
    deleteStudentHandler(req, res, id);
  } else {
    notFoundHandler(req, res);
  }
});

server.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}/api/students`);
});