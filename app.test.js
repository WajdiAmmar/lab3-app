const request = require('supertest');
const app = require('./app');

describe('GET /', () => {
  it('should return Hello World message', async () => {
    const response = await request(app)
      .get('/')
      .expect('Content-Type', /json/)
      .expect(200);

    expect(response.body.message).toBe('Hello World from Lab 3!');
  });
});