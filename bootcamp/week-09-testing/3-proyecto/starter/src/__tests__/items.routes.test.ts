// ============================================================
// INTEGRATION TESTS — items routes
// ============================================================
// Testear el ciclo completo con Supertest + MongoDB Memory Server
// Adaptar rutas y assertions al dominio asignado
// ============================================================

import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { app } from '../app';
import { UserModel } from '../models/user.model';

let mongod: MongoMemoryServer;

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
});

afterEach(async () => {
  for (const collection of Object.values(mongoose.connection.collections)) {
    await collection.deleteMany({});
  }
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});

async function createUser(email: string, name = 'Client') {
  await request(app).post('/api/v1/auth/register').send({ name, email, password: 'Password1!' });
  const response = await request(app).post('/api/v1/auth/login').send({ email, password: 'Password1!' });
  return response.body.accessToken as string;
}

async function createService(token: string) {
  return request(app)
    .post('/api/v1/items')
    .set('Authorization', `Bearer ${token}`)
    .send({ name: 'Mantenimiento de jardin', description: 'Visita semanal' });
}

async function createAdmin(email: string) {
  const token = await createUser(email, 'Worker');
  await UserModel.updateOne({ email }, { role: 'admin' });
  const login = await request(app)
    .post('/api/v1/auth/login')
    .send({ email, password: 'Password1!' });
  return { token, adminToken: login.body.accessToken as string };
}

describe('Items Routes — Integration Tests', () => {
  describe('GET /api/v1/items', () => {
    it('should return 200 with an empty array initially', async () => {
      const response = await request(app).get('/api/v1/items');

      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({ data: [], total: 0 });
    });
  });

  describe('POST /api/v1/items', () => {
    it('should return 201 with valid data and a token', async () => {
      const token = await createUser('client@test.com');
      const response = await createService(token);

      expect(response.status).toBe(201);
      expect(response.body.data).toMatchObject({ name: 'Mantenimiento de jardin' });
    });

    it('should return 422 with invalid data', async () => {
      const token = await createUser('client@test.com');
      const response = await request(app)
        .post('/api/v1/items')
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'X' });

      expect(response.status).toBe(422);
    });

    it('should return 401 without a token', async () => {
      const response = await request(app)
        .post('/api/v1/items')
        .send({ name: 'Mantenimiento de jardin' });

      expect(response.status).toBe(401);
    });
  });

  describe('GET /api/v1/items/:id', () => {
    it('should return 200 with an existing service', async () => {
      const token = await createUser('client@test.com');
      const created = await createService(token);
      const response = await request(app).get(`/api/v1/items/${created.body.data._id}`);

      expect(response.status).toBe(200);
      expect(response.body.data.name).toBe('Mantenimiento de jardin');
    });

    it('should return 404 with a non-existent ID', async () => {
      const response = await request(app).get('/api/v1/items/507f1f77bcf86cd799439011');

      expect(response.status).toBe(404);
    });
  });

  describe('PUT /api/v1/items/:id', () => {
    it('should return 200 when the owner updates a service', async () => {
      const token = await createUser('client@test.com');
      const created = await createService(token);
      const response = await request(app)
        .put(`/api/v1/items/${created.body.data._id}`)
        .set('Authorization', `Bearer ${token}`)
        .send({ description: 'Visita quincenal' });

      expect(response.status).toBe(200);
      expect(response.body.data.description).toBe('Visita quincenal');
    });
  });

  describe('DELETE /api/v1/items/:id', () => {
    it('should return 204 when an admin deletes a service', async () => {
      const { adminToken } = await createAdmin('worker@test.com');
      const created = await createService(adminToken);
      const response = await request(app)
        .delete(`/api/v1/items/${created.body.data._id}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(204);
    });

    it('should return 403 when a non-admin deletes a service', async () => {
      const ownerToken = await createUser('owner@test.com');
      const otherToken = await createUser('other@test.com');
      const created = await createService(ownerToken);
      const response = await request(app)
        .delete(`/api/v1/items/${created.body.data._id}`)
        .set('Authorization', `Bearer ${otherToken}`);

      expect(response.status).toBe(403);
    });
  });
});
