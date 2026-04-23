const request = require('supertest');
const app = require('../server');

let token;

beforeEach(async () => {
  await request(app).post('/api/auth/register').send({
    name: 'Test User',
    email: 'test@gmail.com',
    password: '123456'
  });

  const loginRes = await request(app).post('/api/auth/login').send({
    email: 'test@gmail.com',
    password: '123456'
  });

  token = loginRes.body.token;
});

describe('Transaction API', () => {

  test('Create transaction', async () => {
    const res = await request(app)
      .post('/api/transactions')
      .set('Authorization', `Bearer ${token}`)
      .send({
        amount: 100,
        description: 'Lunch'
      });

    expect(res.statusCode).toBe(201);
  });

  test('Get transactions', async () => {
    const res = await request(app)
      .get('/api/transactions')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
  });

  test('Update transaction', async () => {
    const create = await request(app)
      .post('/api/transactions')
      .set('Authorization', `Bearer ${token}`)
      .send({
        amount: 100,
        description: 'Lunch'
      });

    const res = await request(app)
      .put(`/api/transactions/${create.body._id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        amount: 200
      });

    expect(res.statusCode).toBe(200);
  });

  test('Delete transaction', async () => {
    const create = await request(app)
      .post('/api/transactions')
      .set('Authorization', `Bearer ${token}`)
      .send({
        amount: 100,
        description: 'Lunch'
      });

    const res = await request(app)
      .delete(`/api/transactions/${create.body._id}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
  });

});