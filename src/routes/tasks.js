const express = require('express');
const router = express.Router();

// In-memory storage
let tasks = [];
let nextId = 1;

// TODO: Implement GET /
router.get('/', (req, res) => {
  // Return all tasks
});

// TODO: Implement GET /:id
router.get('/:id', (req, res) => {
  // Return task by id, or 404
});

// TODO: Implement POST /
router.post('/', (req, res) => {
  // Create a new task
  // Validate that title is provided
});

// TODO: Implement PUT /:id
router.put('/:id', (req, res) => {
  // Update task by id, or 404
});

// TODO: Implement DELETE /:id
router.delete('/:id', (req, res) => {
  // Delete task by id, or 404
});

module.exports = router;
