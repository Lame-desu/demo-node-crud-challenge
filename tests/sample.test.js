const chai = require('chai');
const { expect } = chai;
const request = require('supertest');
const app = require('../src/app');

describe('Task API - Sample Tests', () => {
  // Reset state between tests
  beforeEach(async () => {
    // Create a fresh task for tests that need one
  });

  it('POST /tasks - should create a new task', async () => {
    const res = await request(app)
      .post('/tasks')
      .send({ title: 'Test Task', description: 'A test task' });
    expect(res.status).to.equal(201);
    expect(res.body).to.have.property('id');
    expect(res.body.title).to.equal('Test Task');
    expect(res.body.completed).to.equal(false);
  });

  it('GET /tasks - should return all tasks', async () => {
    // First create a task
    await request(app).post('/tasks').send({ title: 'Task 1', description: 'Desc 1' });
    
    const res = await request(app).get('/tasks');
    expect(res.status).to.equal(200);
    expect(res.body).to.be.an('array');
    expect(res.body.length).to.be.greaterThan(0);
  });

  it('GET /tasks/:id - should return 404 for non-existent task', async () => {
    const res = await request(app).get('/tasks/99999');
    expect(res.status).to.equal(404);
  });

  it('DELETE /tasks/:id - should delete a task', async () => {
    const createRes = await request(app)
      .post('/tasks')
      .send({ title: 'To Delete', description: 'Will be deleted' });
    const taskId = createRes.body.id;
    
    const res = await request(app).delete(`/tasks/${taskId}`);
    expect(res.status).to.equal(204);
  });
});
