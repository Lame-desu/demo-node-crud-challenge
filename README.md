# Challenge: Build a Task Management API

Welcome to the **Task Management API** coding challenge! Your goal is to implement a simple in-memory CRUD REST API for managing tasks (a todo-list) using Node.js and Express.

This challenge tests your ability to set up Express routes, parse request bodies, perform basic validation, and return correct HTTP status codes.

---

## Requirements

### Endpoints

Implement the following REST API endpoints:

| Method   | Endpoint       | Description                                      | Success Status |
|----------|---------------|--------------------------------------------------|----------------|
| `GET`    | `/tasks`       | Returns all tasks as a JSON array                | `200`          |
| `GET`    | `/tasks/:id`   | Returns a single task by ID, or 404 if not found | `200` / `404`  |
| `POST`   | `/tasks`       | Creates a new task                               | `201`          |
| `PUT`    | `/tasks/:id`   | Updates a task by ID, or 404 if not found        | `200` / `404`  |
| `DELETE` | `/tasks/:id`   | Deletes a task by ID                             | `204` / `404`  |

### Task Shape

Each task object should have the following structure:

```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false
}
```

- `id` — auto-generated integer (incrementing)
- `title` — string (**required** on creation)
- `description` — string
- `completed` — boolean (defaults to `false` on creation)

### Storage

Tasks are stored **in-memory** — no database is needed. A simple array is fine.

### Validation

- `POST /tasks` must include a `title` field (non-empty string). If `title` is missing or empty, return:
  - Status: `400`
  - Body: `{ "error": "Title is required" }`

### POST /tasks — Request Body

```json
{
  "title": "string (required)",
  "description": "string (optional)"
}
```

**Response** (201):
```json
{
  "id": 1,
  "title": "My Task",
  "description": "Some description",
  "completed": false
}
```

### PUT /tasks/:id — Request Body

Body can include any combination of `title`, `description`, `completed`:

```json
{
  "title": "Updated title",
  "completed": true
}
```

**Response** (200): The full updated task object.

### DELETE /tasks/:id

**Response** (204): No body on success.

---

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. The server will run on `http://localhost:3000`

---

## Files to Edit

- `src/app.js` — Uncomment the route imports and wire up the `/tasks` router
- `src/routes/tasks.js` — Implement all five route handlers (GET, GET/:id, POST, PUT, DELETE)

---

## Running Tests

Click the **"Run Tests"** button to run the sample tests and check your progress.

The sample tests cover basic functionality. There are additional hidden tests that will evaluate edge cases after you submit.

---

## Time Limit

As specified by the recruiter (typically **60 minutes**).

Good luck!
