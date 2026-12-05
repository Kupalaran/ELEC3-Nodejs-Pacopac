# N5 – REST-style API (Students)

A simple REST-style API for **students**, built with Node.js's built-in `http` module. Data is kept in an array inside the program, starting with 3 sample students.

## How to Run

```bash
cd set2/n5-api
npm start
```

The API runs at `http://localhost:8000/api/students`.

## Endpoints

| Method | Endpoint | What it does | Success | Errors |
| --- | --- | --- | --- | --- |
| GET | `/api/students` | Returns all students | 200 | — |
| GET | `/api/students/:id` | Returns one student by id | 200 | 404 if the id does not exist |
| POST | `/api/students` | Adds a new student from the JSON body | 201 + the new student | 400 if the JSON is invalid or `name`/`course` is missing |
| PUT | `/api/students/:id` | Updates a student (only the fields sent) | 200 + the updated student | 404 if the id does not exist, 400 if the JSON is invalid |
| DELETE | `/api/students/:id` | Removes a student | 200 + a message | 404 if the id does not exist |

Any other URL returns `404` with `{ "message": "Route not found" }`.

## Example JSON Body (POST / PUT)

```json
{
  "name": "Ana Garcia",
  "course": "BSIT",
  "yearLevel": 3
}
```

For PUT, send only the fields you want to change, for example `{ "yearLevel": 4 }`.