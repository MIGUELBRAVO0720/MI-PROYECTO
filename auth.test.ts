import { describe, it, expect, beforeAll } from 'vitest';
import { buildApp } from '../src/app';
import { FastifyInstance } from 'fastify';

describe('Módulo de Autenticación (Backend API)', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = await buildApp();
  });

  it('Debe rechazar el inicio de sesión con credenciales inválidas (401)', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: {
        usernameOrEmail: 'invalid_user',
        password: 'WrongPassword123!',
      },
    });

    expect(response.statusCode).toBe(401);
    const json = response.json();
    expect(json.success).toBe(false);
    expect(json.error.code).toBe('INVALID_CREDENTIALS');
  });

  it('Debe solicitar autenticación JWT en rutas protegidas (401)', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/auth/me',
    });

    expect(response.statusCode).toBe(401);
  });
});
