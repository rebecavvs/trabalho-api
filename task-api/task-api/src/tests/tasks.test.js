const request = require('supertest');
const app = require('../app');
const mongoose = require('mongoose');

let token;
let createdTaskId;

beforeAll(async () => {
  const uri = process.env.MONGO_URI_TEST || 'mongodb://localhost:27017/task_api_test';
  await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });

  // criar usuário e pegar token
  await request(app)
    .post('/api/v1/auth/register')
    .send({ name: 'TUser', email: 'tuser@example.com', password: '123456' });

  const res = await request(app)
    .post('/api/v1/auth/login')
    .send({ email: 'tuser@example.com', password: '123456' });

  token = res.body.token;
});

afterAll(async () => {
  await mongoose.connection.db.dropDatabase();
  await mongoose.disconnect();
});

describe('Task CRUD', () => {
  it('should create a task', async () => {
    const res = await request(app)
      .post('/api/v1/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Minha tarefa', description: 'descrição' });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('_id');
    createdTaskId = res.body._id;
  });

  it('should list tasks', async () => {
    const res = await request(app)
      .get('/api/v1/tasks')
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBeTruthy();
  });

  it('should update a task', async () => {
    const res = await request(app)
      .put(`/api/v1/tasks/${createdTaskId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'done' });
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('done');
  });

  it('should delete a task', async () => {
    const res = await request(app)
      .delete(`/api/v1/tasks/${createdTaskId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toBe(204);
  });
});
