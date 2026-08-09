import { Pool } from "pg";

declare global {
  // eslint-disable-next-line no-var
  var pulseforgePool: Pool | undefined;
}

const pool =
  global.pulseforgePool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl:
      process.env.NODE_ENV === "production"
        ? { rejectUnauthorized: false }
        : undefined,
  });

if (process.env.NODE_ENV !== "production") {
  global.pulseforgePool = pool;
}

export async function initializeDatabase() {
  await pool.query(
    `CREATE TABLE IF NOT EXISTS services (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      url TEXT NOT NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'unknown',
      response_time INTEGER NOT NULL DEFAULT 0,
      uptime NUMERIC(5,2) NOT NULL DEFAULT 100,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `,
  );
}

export default pool;
