import supertest from 'supertest';
import app from '../app';

const request = supertest(app.server);

beforeAll(async () => {
  await app.ready();
});

afterAll(async () => {
  await app.close();
});

describe('Products API', () => {
  let productId: string;

  test('GET /api/products returns empty array', async () => {
    const response = await request.get('/api/products');

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });

  test('POST /api/products creates a new product', async () => {
    const response = await request.post('/api/products').send({
      name: 'Laptop',
      description: 'Gaming laptop',
      price: 999,
      category: 'electronics',
      inStock: true,
    });

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body.name).toBe('Laptop');

    productId = response.body.id;
  });

  test('GET /api/products/:id returns created product', async () => {
    const response = await request.get(`/api/products/${productId}`);

    expect(response.status).toBe(200);
    expect(response.body.id).toBe(productId);
  });

  test('PUT /api/products/:id updates the product', async () => {
    const response = await request.put(`/api/products/${productId}`).send({
      name: 'Updated Laptop',
      description: 'Updated description',
      price: 1299,
      category: 'electronics',
      inStock: false,
    });

    expect(response.status).toBe(200);
    expect(response.body.id).toBe(productId);
    expect(response.body.name).toBe('Updated Laptop');
  });

  test('DELETE /api/products/:id deletes the product', async () => {
    const response = await request.delete(`/api/products/${productId}`);

    expect(response.status).toBe(204);
  });

  test('GET /api/products/:id returns 404 for deleted product', async () => {
    const response = await request.get(`/api/products/${productId}`);

    expect(response.status).toBe(404);
  });
});