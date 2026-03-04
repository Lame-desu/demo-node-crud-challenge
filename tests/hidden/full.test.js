const chai = require('chai');
const { expect } = chai;
const request = require('supertest');
const app = require('../../src/app');

describe('Task API - Full Test Suite (Hidden)', () => {
  it('POST /tasks - should create a task with auto-generated id', async () => {
    const res = await request(app)
      .post('/tasks')
      .send({ title: 'Auto ID Task', description: 'Testing auto ID' });
    expect(res.status).to.equal(201);
    expect(res.body.id).to.be.a('number');
    expect(res.body.completed).to.equal(false);
  });

  it('POST /tasks - should return 400 when title is missing', async () => {
    const res = await request(app)
      .post('/tasks')
      .send({ description: 'No title' });
    expect(res.status).to.equal(400);
    expect(res.body).to.have.property('error');
  });

  it('POST /tasks - should return 400 when body is empty', async () => {
    const res = await request(app).post('/tasks').send({});
    expect(res.status).to.equal(400);
  });

  it('GET /tasks - should return empty array when no tasks exist', async () => {
    const res = await request(app).get('/tasks');
    expect(res.status).to.equal(200);
    expect(res.body).to.be.an('array');
  });

  it('GET /tasks/:id - should return the correct task', async () => {
    const createRes = await request(app)
      .post('/tasks')
      .send({ title: 'Find Me', description: 'Specific task' });
    const taskId = createRes.body.id;

    const res = await request(app).get(`/tasks/${taskId}`);
    expect(res.status).to.equal(200);
    expect(res.body.title).to.equal('Find Me');
    expect(res.body.id).to.equal(taskId);
  });

  it('PUT /tasks/:id - should update task title', async () => {
    const createRes = await request(app)
      .post('/tasks')
      .send({ title: 'Original', description: 'Original desc' });
    const taskId = createRes.body.id;

    const res = await request(app)
      .put(`/tasks/${taskId}`)
      .send({ title: 'Updated' });
    expect(res.status).to.equal(200);
    expect(res.body.title).to.equal('Updated');
    expect(res.body.description).to.equal('Original desc');
  });

  it('PUT /tasks/:id - should update completed status', async () => {
    const createRes = await request(app)
      .post('/tasks')
      .send({ title: 'Toggle', description: 'Toggle completed' });
    const taskId = createRes.body.id;

    const res = await request(app)
      .put(`/tasks/${taskId}`)
      .send({ completed: true });
    expect(res.status).to.equal(200);
    expect(res.body.completed).to.equal(true);
  });

  it('PUT /tasks/:id - should return 404 for non-existent task', async () => {
    const res = await request(app)
      .put('/tasks/99999')
      .send({ title: 'Ghost' });
    expect(res.status).to.equal(404);
  });

  it('DELETE /tasks/:id - should return 404 for non-existent task', async () => {
    const res = await request(app).delete('/tasks/99999');
    expect(res.status).to.equal(404);
  });

  it('DELETE /tasks/:id - task should not be accessible after deletion', async () => {
    const createRes = await request(app)
      .post('/tasks')
      .send({ title: 'Delete Me', description: 'Gone soon' });
    const taskId = createRes.body.id;

    await request(app).delete(`/tasks/${taskId}`);
    const getRes = await request(app).get(`/tasks/${taskId}`);
    expect(getRes.status).to.equal(404);
  });

  it('POST /tasks - should handle multiple sequential creates with incrementing IDs', async () => {
    const res1 = await request(app)
      .post('/tasks')
      .send({ title: 'First', description: 'First task' });
    const res2 = await request(app)
      .post('/tasks')
      .send({ title: 'Second', description: 'Second task' });
    expect(res2.body.id).to.be.greaterThan(res1.body.id);
  });

  it('PUT /tasks/:id - should not change id when updating', async () => {
    const createRes = await request(app)
      .post('/tasks')
      .send({ title: 'Keep ID', description: 'ID should stay' });
    const taskId = createRes.body.id;

    const res = await request(app)
      .put(`/tasks/${taskId}`)
      .send({ title: 'New Title', id: 999 });
    expect(res.status).to.equal(200);
    expect(res.body.id).to.equal(taskId);
  });
});
