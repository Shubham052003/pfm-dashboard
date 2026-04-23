const request = require('supertest');
const app = require('../server');

describe('Auth API', () => {
const email = `test${Date.now()}@gmail.com`;

const res = await request(app)
  .post('/api/auth/register')
  .send({
    name: 'Test User',
    email,
    password: '123456'
  });

  test('Login user', async () => {
    await request(app)
      .post('/api/auth/register')
      .send({
        email: 'test@gmail.com',
        password: '123456'
      });

    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'test@gmail.com',
        password: '123456'
      });

    expect(res.body.token).toBeDefined();
  });
});