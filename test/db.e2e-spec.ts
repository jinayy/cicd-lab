import { existsSync } from 'node:fs';
import mysql from 'mysql2/promise';
import { describe, it, expect } from 'vitest';

if (existsSync('.env')) process.loadEnvFile('.env');

describe('Database', () => {
  it('connects to MySQL', async () => {
    const db = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      allowPublicKeyRetrieval: process.env.DB_HOST === 'localhost',
    });

    const [rows] = await db.query('SELECT 1 + 1 AS result');
    expect(rows).toEqual([{ result: 2 }]);

    await db.end();
  });
});