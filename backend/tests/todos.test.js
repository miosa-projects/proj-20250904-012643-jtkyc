const request = require('supertest');
const app = require('../app');

describe('Todos API', () => {
  let todoId;

  test('POST /api/todos - create new todo', async () => {
    const res = await request(app)
      .post('/api/todos')
      .send({ title: 'Test Todo' });
    
    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('Test Todo');
    expect(res.body.completed).toBe(false);
    todoId = res.body.id;
  });

  test('GET /api/todos - get all todos', async () => {
    const res = await request(app).get('/api/todos');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('GET /api/todos/:id - get single todo', async () => {
    const res = await request(app).get(`/api/todos/${todoId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(todoId);
  });

  test('PUT /api/todos/:id - update todo', async () => {
    const res = await request(app)
      .put(`/api/todos/${todoId}`)
      .send({ completed: true });
    
    expect(res.statusCode).toBe(200);
    expect(res.body.completed).toBe(true);
  });

  test('DELETE /api/todos/:id - delete todo', async () => {
    const res = await request(app).delete(`/api/todos/${todoId}`);
    expect(res.statusCode).toBe(200);
  });
});