import { Pool } from 'pg';

const globalForDb = globalThis as unknown as { pool?: Pool };

// Created on first use so that `next build` does not need a database.
// Kept on globalThis so hot reloads reuse the same connections.
export function getPool(): Pool {
  if (!globalForDb.pool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error('Please define the DATABASE_URL environment variable in .env.local');
    }
    globalForDb.pool = new Pool({ connectionString });
  }
  return globalForDb.pool;
}
